import { Scene } from "phaser";
import { Card } from "./Card";
import { GameOrganizer } from "./game_org/game.organizer";
import { Card_Info, suit_shapes } from "../repaly.data";

// Whot scoring: a card is worth its number, and stars count double.
// CHECK THIS MATCHES THE SERVER, which is what actually picks the winner.
const STAR_SUIT = 4;
const STAR_MULTIPLIER = 2;

export const card_points = (card: Card_Info) =>
    card.number * (card.suit === STAR_SUIT ? STAR_MULTIPLIER : 1);

const CARD_SCALE = 0.75;
const MAX_ROW_WIDTH = 880;
const ROW_Y = [530, 250]; // player 0 below, player 1 above, as on the board
const MAX_COUNT_MS = 3000; // for all the cards together
const HOLD_MS = 1800; // time to read the totals

// Lays out both final hands and adds them up one card at a time, then calls
// `on_done`. Every object created goes through `track` so the caller can
// destroy it. Returns a function that cancels the count.
export function show_card_count(
    scene: Scene,
    organizer: GameOrganizer,
    names: string[],
    hands: Card_Info[][],
    depth: number,
    track: (obj: Phaser.GameObjects.GameObject) => void,
    on_done: () => void,
) {
    const cx = scene.scale.width / 2;

    const text = (y: number, value: string, size: number, color = "#ffffff") => {
        const t = scene.add
            .text(cx, y, value, {
                fontStyle: "bold",
                fontSize: `${size}px`,
                color,
                stroke: "#000000",
                strokeThickness: 8,
            })
            .setOrigin(0.5)
            .setDepth(depth + 1);
        track(t);
        return t;
    };

    track(
        scene.add
            .rectangle(cx, scene.scale.height / 2, 100000, 100000, 0x2c071a, 0.96)
            .setDepth(depth),
    );
    text(50, "Counting cards ...", 40, "#ffd700");

    // One step per card, top row first.
    const steps: (() => void)[] = [];

    for (const player of [1, 0]) {
        const hand = hands[player] ?? [];
        const y = ROW_Y[player];
        const name = names[player] || `Player ${player + 1}`;
        const count = `${hand.length} card${hand.length === 1 ? "" : "s"}`;
        text(y - 100, `${name} - ${count}`, 28);
        const total_text = text(y + 95, "Total: 0", 34, "#ffd700");

        const spacing =
            hand.length > 1
                ? Math.min(90, MAX_ROW_WIDTH / (hand.length - 1))
                : 0;
        let total = 0;

        hand.forEach((info, i) => {
            const card = new Card(
                scene,
                suit_shapes[info.suit],
                info.number,
                cx + (i - (hand.length - 1) / 2) * spacing,
                y,
                0,
                player,
                0,
                null,
                organizer,
            );
            card.show_face(card.shape, card.number);
            card.card
                .setDepth(depth + 2 + i)
                .setScale(CARD_SCALE)
                .setVisible(false);
            track(card.card);

            steps.push(() => {
                card.card.setVisible(true);
                total += card_points(info);
                total_text.setText(`Total: ${total}`);
                scene.sound.play("card_play");
            });
        });
    }

    const step_ms = Math.min(350, MAX_COUNT_MS / Math.max(steps.length, 1));
    const total_ms = step_ms * steps.length;

    const timers = steps.map((step, i) =>
        scene.time.delayedCall(step_ms * (i + 1), step),
    );
    timers.push(scene.time.delayedCall(total_ms + HOLD_MS, on_done));

    return () => timers.forEach((t) => t.remove(false));
}
