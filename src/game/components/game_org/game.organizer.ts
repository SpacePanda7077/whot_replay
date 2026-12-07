import { Scene } from "phaser";

import { Card } from "../Card";
import { Player } from "../Player";
import { Card_Info, Hands, suit_shapes } from "../../repaly.data";
import { CardCounterAndAvatar } from "../Card_Counter_anD_Avatar";
import { Players } from "../../../store/replay.store";

export type placement = {
    x: number;
    y: number;
    rot: number;
    play_rot: number;
    // Centre of the fan of cards this player holds.
    hand_x: number;
    hand_y: number;
    // +1: fan arches upwards (bottom player), -1: downwards (top player).
    side: number;
};

// Depth of held cards, so each one overlaps the card to its left.
export const HAND_DEPTH = 1000;
const CARD_SPACING = 88;
const MAX_FAN_WIDTH = 440; // big hands squeeze together to stay in this

// Where card `index` of `total` sits in a player's hand.
export function fan_position(place: placement, index: number, total: number) {
    const half = (total - 1) / 2;
    const k = index - half;
    const t = half > 0 ? k / half : 0; // -1 (left edge) .. 1 (right edge)
    const spacing =
        total > 1
            ? Math.min(CARD_SPACING, MAX_FAN_WIDTH / (total - 1))
            : 0;

    return {
        x: place.hand_x + k * spacing,
        y: place.hand_y + place.side * t * t * 25,
        rot: place.side * t * 15,
    };
}

export class GameOrganizer {
    initial_deck: Card[] = [];
    scene: Scene;
    placements: placement[];
    market_offset = 0;
    players: Player[] = [];
    turn_circle: Phaser.GameObjects.Arc;

    // When true, Card.move_to / Card.reveal skip tweens and jump straight to
    // their final state. Game1 turns this on while fast-forwarding catch-up
    // frames after a refresh.
    instant = false;

    // So the "market finished" notice only shows once per game.
    market_announced = false;

    // Everything drawn for the betting preview, removed when the game starts.
    preview_objects: Phaser.GameObjects.Container[] = [];

    constructor(scene: Scene) {
        this.scene = scene;
        const width = scene.scale.width;
        const height = scene.scale.height;

        // The fans sit above and below the play pile, so each avatar goes
        // off to one side of its own cards.
        this.placements = [
            // 0: bottom
            {
                x: width + 16,
                y: height - 148,
                rot: 0,
                play_rot: 60,
                hand_x: width / 2,
                hand_y: height - 120,
                side: 1,
            },
            // 1: top
            {
                x: 130,
                y: 70,
                rot: 0,
                play_rot: 40,
                hand_x: width / 2,
                hand_y: 120,
                side: -1,
            },
        ];

        this.turn_circle = this.scene.add
            .circle(-1000, -1000, 65, 0xff0000, 0.5)
            .setStrokeStyle(5, 0xff0000);
        scene.tweens.add({
            targets: this.turn_circle,
            scale: 1.1,
            yoyo: true,
            repeat: -1,
            duration: 1000,
        });
    }

    // Both players holding their cards face up in a fan.
    show_preview(players: Players, hands: Hands) {
        this.clear_preview();

        players.forEach((info, playerIndex) => {
            const place = this.placements[playerIndex];
            const cards = hands[info.player_index];

            cards.forEach((info_card, i) => {
                const { x, y, rot } = fan_position(place, i, cards.length);
                const card = new Card(
                    this.scene,
                    suit_shapes[info_card.suit],
                    info_card.number,
                    x,
                    y,
                    rot,
                    playerIndex,
                    0,
                    null,
                    this,
                );
                card.show_face(card.shape, card.number);
                card.card.setDepth(HAND_DEPTH + i);
                this.preview_objects.push(card.card);
            });

            const avatar = new CardCounterAndAvatar(
                this.scene,
                place.x,
                place.y,
                cards.length,
                info.full_name,
            );
            this.preview_objects.push(avatar.container);
        });
    }

    clear_preview() {
        for (const obj of this.preview_objects) obj.destroy();
        this.preview_objects = [];
    }

    initialze_game(
        initial_deck: Card_Info[],
        players: Players,
        initail_hands: Card_Info[][],
    ) {
        // Make initialisation idempotent.
        this.players = [];
        this.initial_deck = [];
        this.market_offset = 0;
        this.market_announced = false;

        players.forEach((decks, playerIndex) => {
            const placemant = this.placements[playerIndex];
            const player = new Player(
                this.scene,
                this,
                playerIndex,
                initail_hands[decks.player_index],
                placemant,
                decks.full_name,
            );
            this.players[playerIndex] = player;
        });

        this.arrange_market(initial_deck);
    }

    // Banner shown when the last market card has been taken. Returns true if
    // it was shown by this call.
    announce_market_finished() {
        if (this.market_announced || this.initial_deck.length > 0) return false;
        this.market_announced = true;

        const x = this.scene.scale.width / 2;
        const y = this.scene.scale.height / 2;
        const banner = this.scene.add
            .text(x, y, "Market finished!", {
                fontStyle: "bold",
                fontSize: "56px",
                color: "#ffd700",
                backgroundColor: "#2c071a",
                padding: { x: 32, y: 18 },
            })
            .setOrigin(0.5)
            .setDepth(5000000)
            .setScale(0);

        this.scene.tweens.chain({
            targets: banner,
            tweens: [
                { scale: 1, duration: 300, ease: "Back.easeOut" },
                { alpha: 0, delay: 1600, duration: 300 },
            ],
            onComplete: () => banner.destroy(),
        });
        return true;
    }

    arrange_market(market_decks: Card_Info[]) {
        const width = this.scene.scale.width;
        const height = this.scene.scale.height;

        for (const deck of market_decks) {
            const c = new Card(
                this.scene,
                suit_shapes[deck.suit],
                deck.number,
                width / 2 - 300,
                height / 2,
                0,
                -1,
                0,
                null,
                this,
            );
            this.initial_deck.push(c);
            this.market_offset += 1;
        }
    }

    addCardCounterAndAvatar(x: number, y: number) {
        const container = this.scene.add.container(x, y);
        const border = this.scene.add.circle(0, 50, 55, 0x703857);
        const avatar = this.scene.add
            .sprite(0, 50, "avatar_1")
            .setDisplaySize(100, 100);
        const text_border = this.scene.add.circle(50, -30, 30, 0x361527);
        const text_bg = this.scene.add.circle(50, -30, 25, 0x12070d);
        const card_left_text = this.scene.add
            .text(50, -30, "6", {
                fontSize: "24px",
                fontStyle: "bold",
                fontFamily: "Arial",
            })
            .setOrigin(0.5);

        container
            .add([border, avatar, text_border, text_bg, card_left_text])
            .setDepth(1000000);
    }
}
