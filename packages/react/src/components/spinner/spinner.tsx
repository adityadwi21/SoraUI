import { forwardRef } from "react";
import { Loader2 } from "../../utils/icons";
import { cx } from "../../utils/part";
import type { SpinnerProps } from "./spinner.types";

export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(
  ({ size = 16, className, ...props }, ref) => (
    <Loader2
      ref={ref}
      role="status"
      aria-label="Loading"
      size={size}
      className={cx("sora-spinner", className)}
      {...props}
    />
  ),
);
Spinner.displayName = "Spinner";
