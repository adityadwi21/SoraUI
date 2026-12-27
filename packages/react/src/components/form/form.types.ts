import type { FormHTMLAttributes, ReactElement, ReactNode } from "react";
import type {
  ControllerProps,
  ControllerRenderProps,
  FieldPath,
  FieldValues,
  SubmitErrorHandler,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";

export interface FormProps<
  Values extends FieldValues,
  Context,
  Output extends FieldValues,
> extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "onInvalid"> {
  /** What `useForm` returned. */
  form: UseFormReturn<Values, Context, Output>;
  /** Called with the values once they are valid. */
  onSubmit: SubmitHandler<Output>;
  onInvalid?: SubmitErrorHandler<Values> | undefined;
}

export interface FormFieldProps<
  Values extends FieldValues,
  Name extends FieldPath<Values>,
> extends Pick<
  ControllerProps<Values, Name>,
  "name" | "rules" | "defaultValue"
> {
  /** `form.control`. It gives `name` and `value` their types. */
  control?: ControllerProps<Values, Name>["control"];
  label?: ReactNode | undefined;
  description?: ReactNode | undefined;
  orientation?: "vertical" | "horizontal" | "responsive" | undefined;
  className?: string | undefined;
  /** Spread the props on the control. They connect the label and the error. */
  children: (
    props: ControllerRenderProps<Values, Name> & {
      id: string;
      "aria-invalid": boolean;
      "aria-describedby": string | undefined;
    },
  ) => ReactElement;
}
