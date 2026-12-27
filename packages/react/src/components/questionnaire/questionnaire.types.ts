import type {
  FieldsetHTMLAttributes,
  FormHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from "react";
import type { ButtonProps } from "../button/button.types";

export interface QuestionnaireQuestion {
  name: string;
  required?: boolean;
  /** Allows more than one choice. */
  multiple?: boolean;
  choices?: readonly { value: string }[];
}
export interface QuestionnaireProps extends FormHTMLAttributes<HTMLFormElement> {
  /** The questions in order. Extra keys, such as a title, are allowed. */
  items: readonly QuestionnaireQuestion[];
  /** Name of the question that is shown. */
  item?: string;
  defaultItem?: string;
  onItemChange?: (name: string) => void;
  /** Lets people pick a choice with a letter or a number key. */
  shortcuts?: "letters" | "numbers";
  /** Returns a message when the answers to a question are not acceptable. */
  validate?: (name: string, answers: string[]) => string | undefined;
}
export interface QuestionnaireItemProps extends FieldsetHTMLAttributes<HTMLFieldSetElement> {
  /** The `name` of the question in `items`. */
  name: string;
}
export interface QuestionnaireTitleProps extends HTMLAttributes<HTMLLegendElement> {}
export interface QuestionnaireDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}
export interface QuestionnaireChoicesProps extends HTMLAttributes<HTMLDivElement> {}
export interface QuestionnaireChoiceProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "name" | "value"
> {
  value: string;
  children?: ReactNode;
}
export interface QuestionnaireInputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "name"
> {}
export interface QuestionnaireErrorProps extends HTMLAttributes<HTMLParagraphElement> {}
export interface QuestionnaireProgressProps extends HTMLAttributes<HTMLDivElement> {}
export interface QuestionnaireActionsProps extends HTMLAttributes<HTMLDivElement> {}
export interface QuestionnairePreviousProps extends ButtonProps {}
export interface QuestionnaireSkipProps extends ButtonProps {}
export interface QuestionnaireNextProps extends ButtonProps {}
export interface QuestionnaireSubmitProps extends ButtonProps {}
