export interface Card_Info {
    suit: number;
    number: number;
}

// [orange player, blue player], six cards each.
export type Hands = [Card_Info[], Card_Info[]];

export const suit_shapes = [
    "circle",
    "triangle",
    "cross",
    "square",
    "star",
    "whot",
];

