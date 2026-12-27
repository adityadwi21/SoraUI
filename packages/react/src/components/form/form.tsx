import { useId } from "react";
import {
  Controller,
  FormProvider,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "../field/field";
import { cx } from "../../utils/part";
import type { FormFieldProps, FormProps } from "./form.types";

/** A form for React Hook Form, which submits only valid values. */
export function Form<
  Values extends FieldValues,
  Context,
  Output extends FieldValues,
>({
  form,
  onSubmit,
  onInvalid,
  className,
  ...props
}: FormProps<Values, Context, Output>) {
  return (
    <FormProvider {...form}>
      <form
        // The messages come from the form's own rules, not from the browser
        noValidate
        onSubmit={form.handleSubmit(onSubmit, onInvalid)}
        className={cx("sora-form", className)}
        {...props}
      />
    </FormProvider>
  );
}

/** One control with its label, description and error message. */
export function FormField<
  Values extends FieldValues = FieldValues,
  Name extends FieldPath<Values> = FieldPath<Values>,
>({
  name,
  control,
  rules,
  defaultValue,
  label,
  description,
  orientation = "vertical",
  className,
  children,
}: FormFieldProps<Values, Name>) {
  const id = useId();
  return (
    <Controller
      name={name}
      {...(control && { control })}
      {...(rules && { rules })}
      {...(defaultValue !== undefined && { defaultValue })}
      render={({ field, fieldState: { invalid, error } }) => {
        const labelElement = label && (
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
        );
        const texts = (
          <>
            {description && (
              <FieldDescription id={`${id}-description`}>
                {description}
              </FieldDescription>
            )}
            <FieldError id={`${id}-error`} errors={[error]} />
          </>
        );
        const controlElement = children({
          ...field,
          id,
          "aria-invalid": invalid,
          "aria-describedby":
            cx(
              description ? `${id}-description` : null,
              error?.message ? `${id}-error` : null,
            ) || undefined,
        });
        return (
          <Field
            orientation={orientation}
            invalid={invalid}
            {...(className && { className })}
          >
            {orientation === "vertical" ? (
              <>
                {labelElement}
                {controlElement}
                {texts}
              </>
            ) : (
              <>
                {controlElement}
                <FieldContent>
                  {labelElement}
                  {texts}
                </FieldContent>
              </>
            )}
          </Field>
        );
      }}
    />
  );
}
export type * from "./form.types";
