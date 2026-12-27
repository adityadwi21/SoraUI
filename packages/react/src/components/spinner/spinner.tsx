import { forwardRef } from "react";
import { LoaderCircle } from "lucide-react";
import { cx } from "../../utils/part";
import type { SpinnerProps } from "./spinner.types";

export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(
  ({ size = 16, className, ...props }, ref) => (
    <LoaderCircle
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
