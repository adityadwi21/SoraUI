import type { SVGAttributes } from "react";

export interface SpinnerProps extends SVGAttributes<SVGSVGElement> {
  /** Width and height, as a number of pixels or a CSS length. */
  size?: number | string;
}
