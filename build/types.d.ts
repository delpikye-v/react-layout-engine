export type SizeRule = number | "fill" | "hug" | {
    min?: number;
    max?: number;
};
export type Align = "start" | "center" | "end";
export interface LayoutNode {
    id: string;
    parent?: LayoutNode;
    children: LayoutNode[];
    widthRule: SizeRule;
    heightRule: SizeRule;
    computedWidth: number;
    computedHeight: number;
    x: number;
    y: number;
    gap?: number;
    direction?: "vertical" | "horizontal";
    align?: Align;
    ref?: HTMLElement | null;
}
