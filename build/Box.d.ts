import React from "react";
import { SizeRule, Align } from "./types";
interface BoxProps {
    width?: SizeRule;
    height?: SizeRule;
    gap?: number;
    direction?: "vertical" | "horizontal";
    align?: Align;
    children?: React.ReactNode;
}
export declare function Box({ width, height, gap, direction, align, children }: BoxProps): import("react/jsx-runtime").JSX.Element;
export {};
