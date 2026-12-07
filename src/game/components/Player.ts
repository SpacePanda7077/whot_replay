import { Scene } from "phaser";
import { Card } from "./Card";
import {
    fan_position,
    GameOrganizer,
    HAND_DEPTH,
    placement,
} from "./game_org/game.organizer";
import { Card_Info, suit_shapes } from "../repaly.data";
import { CardCounterAndAvatar } from "./Card_Counter_anD_Avatar";

export class Player {
    scene: Scene;
    cards: Card[] = [];
    game_organizer: GameOrganizer;
    placement: placement;
    player_index: number;
    avatar: CardCounterAndAvatar;
    constructor(
        scene: Scene,
        game_organizer: GameOrganizer,
        player_index: number,
        cards: Card_Info[],
        placement: placement,
        name: string,
    ) {
        this.scene = scene;
        this.game_organizer = game_organizer;
        this.player_index = player_index;
        this.placement = placement;
        this.initialize(cards);
        this.avatar = new CardCounterAndAvatar(
            scene,
            placement.x,
            placement.y,
            cards.length,
            name,
        );
    }
    initialize(card_info: Card_Info[]) {
        card_info.forEach((card, cardIndex) => {
            this.arrange_decks(
                this.player_index,
                card,
                cardIndex,
                card_info.length,
            );
        });
    }

    arrange_decks(
        playerIndex: number,
        card_info: Card_Info,
        cardIndex: number,
        totalCards: number,
    ) {
        const { x, y, rot } = fan_position(
            this.placement,
            cardIndex,
            totalCards,
        );

        const card = new Card(
            this.scene,
            suit_shapes[card_info.suit],
            card_info.number,
            x,
            y,
            rot,
            playerIndex,
            this.placement.play_rot,
            this,
            this.game_organizer,
        );
        card.show_face(card.shape, card.number);
        card.card.setDepth(HAND_DEPTH + cardIndex);

        this.cards.push(card);
    }

    // Removes and returns the held card that is being played, so the right
    // one leaves the hand. Falls back to the first card if none matches.
    take_card(info: Card_Info) {
        const found = this.cards.findIndex(
            (c) =>
                c.shape === suit_shapes[info.suit] && c.number === info.number,
        );
        const [card] = this.cards.splice(Math.max(found, 0), 1);
        this.refresh_hand(this.player_index);
        return card;
    }

    add_card_to_hand(playerIndex: number, card: Card) {
        this.cards.push(card);
        this.refresh_hand(playerIndex);
        this.avatar.update_cards_left(this.cards.length);
    }

    refresh_hand(playerIndex: number) {
        this.cards.forEach((card, cardIndex) => {
            const { x, y, rot } = fan_position(
                this.placement,
                cardIndex,
                this.cards.length,
            );
            card.card.setDepth(HAND_DEPTH + cardIndex);
            card.move_to(x, y, rot, playerIndex);
        });
    }
}
