import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { chain } from "../../utils/events";
import { createPart, cx } from "../../utils/part";
import { Button } from "../button/button";
import { Kbd } from "../kbd/kbd";
import type {
  QuestionnaireActionsProps,
  QuestionnaireChoiceProps,
  QuestionnaireChoicesProps,
  QuestionnaireDescriptionProps,
  QuestionnaireErrorProps,
  QuestionnaireInputProps,
  QuestionnaireItemProps,
  QuestionnaireNextProps,
  QuestionnairePreviousProps,
  QuestionnaireProgressProps,
  QuestionnaireProps,
  QuestionnaireQuestion,
  QuestionnaireSkipProps,
  QuestionnaireSubmitProps,
  QuestionnaireTitleProps,
} from "./questionnaire.types";

interface QuestionnaireContextValue {
  items: readonly QuestionnaireQuestion[];
  index: number;
  errors: Record<string, string>;
  shortcuts: "letters" | "numbers" | undefined;
  goTo: (index: number) => void;
  skip: () => void;
}

const QuestionnaireContext = createContext<QuestionnaireContextValue | null>(
  null,
);
const ItemContext = createContext<{ name: string; errorId: string } | null>(
  null,
);

function useQuestionnaire() {
  const context = useContext(QuestionnaireContext);
  if (!context)
    throw new Error("Questionnaire parts must be inside a <Questionnaire>");
  return context;
}

function useQuestion() {
  const context = useContext(ItemContext);
  if (!context)
    throw new Error("This part must be inside a <QuestionnaireItem>");
  const question = useQuestionnaire().items.find(
    (item) => item.name === context.name,
  );
  return { ...context, question };
}

const getFieldset = (form: HTMLFormElement | null, question?: string) =>
  [...(form?.querySelectorAll("fieldset") ?? [])].find(
    (el) => el.dataset.question === question,
  );

/**
 * A form that shows one question at a time. The answers stay in the form, so
 * `new FormData(event.currentTarget)` has all of them in `onSubmit`.
 */
export const Questionnaire = forwardRef<HTMLFormElement, QuestionnaireProps>(
  (
    {
      items,
      item: controlledItem,
      defaultItem,
      onItemChange,
      shortcuts,
      validate,
      className,
      onSubmit,
      onReset,
      onInput,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const formRef = useRef<HTMLFormElement | null>(null);
    const [uncontrolledItem, setUncontrolledItem] = useState(
      defaultItem ?? items[0]?.name,
    );
    const [errors, setErrors] = useState<Record<string, string>>({});
    const name = controlledItem ?? uncontrolledItem;
    const index = Math.max(
      0,
      items.findIndex((item) => item.name === name),
    );

    const current = items[index]?.name;

    // The first render leaves the focus where it is on the page
    const focusNext = useRef(false);
    useEffect(() => {
      if (!focusNext.current) return;
      focusNext.current = false;
      const fieldset = getFieldset(formRef.current, current);
      const control =
        fieldset?.querySelector<HTMLElement>("input:checked") ??
        fieldset?.querySelector<HTMLElement>("input");
      control?.focus();
    }, [current]);

    const goTo = (next: number) => {
      const target = items[next];
      if (!target || next === index) return;
      focusNext.current = true;
      setUncontrolledItem(target.name);
      onItemChange?.(target.name);
    };

    const findError = (question: QuestionnaireQuestion) => {
      const answers = new FormData(formRef.current!)
        .getAll(question.name)
        .map(String)
        .filter((answer) => answer.trim() !== "");
      const message = validate?.(question.name, answers);
      if (message) return message;
      return question.required && answers.length === 0
        ? "Choose or type an answer."
        : undefined;
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
      const isLast = index === items.length - 1;
      const toCheck = isLast ? items : [items[index]!];
      const invalid = toCheck.find((question) => findError(question));
      if (invalid) {
        e.preventDefault();
        setErrors({ [invalid.name]: findError(invalid)! });
        goTo(items.indexOf(invalid));
        return;
      }
      setErrors({});
      if (isLast) onSubmit?.(e);
      else {
        e.preventDefault();
        goTo(index + 1);
      }
    };

    const skip = () => {
      const fieldset = getFieldset(formRef.current, current);
      fieldset?.querySelectorAll("input").forEach((input) => {
        if (input.type === "text") input.value = "";
        else input.checked = false;
      });
      setErrors({});
      if (index === items.length - 1) formRef.current?.requestSubmit();
      else goTo(index + 1);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
      const target = e.target as HTMLInputElement;
      const isTyping = target.matches(
        'textarea, input:not([type="radio"]):not([type="checkbox"])',
      );
      if (!shortcuts || isTyping || e.ctrlKey || e.metaKey || e.altKey) return;
      const choice = getFieldset(
        formRef.current,
        current,
      )?.querySelector<HTMLInputElement>(
        `[data-shortcut="${CSS.escape(e.key.toUpperCase())}"]`,
      );
      if (!choice) return;
      e.preventDefault();
      choice.click();
      choice.focus();
    };

    return (
      <QuestionnaireContext.Provider
        value={{ items, index, errors, shortcuts, goTo, skip }}
      >
        <form
          ref={(el) => {
            formRef.current = el;
            if (typeof ref === "function") ref(el);
            else if (ref) ref.current = el;
          }}
          noValidate
          onSubmit={handleSubmit}
          onReset={chain(onReset, () => {
            setErrors({});
            goTo(0);
          })}
          onInput={chain(onInput, () => setErrors({}))}
          onKeyDown={chain(onKeyDown, handleKeyDown)}
          className={cx("sora-questionnaire", className)}
          {...props}
        />
      </QuestionnaireContext.Provider>
    );
  },
);
Questionnaire.displayName = "Questionnaire";

export const QuestionnaireItem = forwardRef<
  HTMLFieldSetElement,
  QuestionnaireItemProps
>(({ name, className, ...props }, ref) => {
  const { items, index, errors } = useQuestionnaire();
  const errorId = useId();
  return (
    <ItemContext.Provider value={{ name, errorId }}>
      <fieldset
        ref={ref}
        data-question={name}
        hidden={items[index]?.name !== name}
        aria-describedby={errors[name] ? errorId : undefined}
        className={cx("sora-questionnaire__item", className)}
        {...props}
      />
    </ItemContext.Provider>
  );
});
QuestionnaireItem.displayName = "QuestionnaireItem";

export const QuestionnaireTitle = createPart<
  QuestionnaireTitleProps,
  HTMLLegendElement
>("QuestionnaireTitle", "legend", "sora-questionnaire__title");
export const QuestionnaireDescription = createPart<
  QuestionnaireDescriptionProps,
  HTMLParagraphElement
>("QuestionnaireDescription", "p", "sora-questionnaire__description");
export const QuestionnaireChoices = createPart<
  QuestionnaireChoicesProps,
  HTMLDivElement
>("QuestionnaireChoices", "div", "sora-questionnaire__choices");
export const QuestionnaireActions = createPart<
  QuestionnaireActionsProps,
  HTMLDivElement
>("QuestionnaireActions", "div", "sora-questionnaire__actions");

export const QuestionnaireChoice = forwardRef<
  HTMLInputElement,
  QuestionnaireChoiceProps
>(({ value, className, style, onChange, children, ...props }, ref) => {
  const { shortcuts } = useQuestionnaire();
  const { name, question } = useQuestion();
  const position =
    question?.choices?.findIndex((choice) => choice.value === value) ?? -1;
  const shortcut =
    !shortcuts || position < 0
      ? undefined
      : shortcuts === "letters"
        ? String.fromCharCode(65 + position)
        : String(position + 1);

  return (
    <label
      className={cx("sora-questionnaire__choice", className)}
      style={style}
    >
      <input
        ref={ref}
        type={question?.multiple ? "checkbox" : "radio"}
        name={name}
        value={value}
        data-shortcut={shortcut}
        onChange={chain(onChange, (e) => {
          // One answer only: a choice replaces what was typed
          if (question?.multiple) return;
          const text = e.currentTarget
            .closest("fieldset")
            ?.querySelector<HTMLInputElement>('input[type="text"]');
          if (text) text.value = "";
        })}
        className="sora-questionnaire__control"
        {...props}
      />
      <span className="sora-questionnaire__choice-text">{children}</span>
      {shortcut && <Kbd aria-hidden="true">{shortcut}</Kbd>}
    </label>
  );
});
QuestionnaireChoice.displayName = "QuestionnaireChoice";

export const QuestionnaireInput = forwardRef<
  HTMLInputElement,
  QuestionnaireInputProps
>(({ className, onChange, ...props }, ref) => {
  const { name, question } = useQuestion();
  return (
    <input
      ref={ref}
      type="text"
      name={name}
      autoComplete="off"
      onChange={chain(onChange, (e) => {
        if (question?.multiple || !e.currentTarget.value) return;
        e.currentTarget
          .closest("fieldset")
          ?.querySelectorAll<HTMLInputElement>("input:checked")
          .forEach((input) => {
            input.checked = false;
          });
      })}
      className={cx("sora-input sora-input--md", className)}
      {...props}
    />
  );
});
QuestionnaireInput.displayName = "QuestionnaireInput";

export const QuestionnaireError = forwardRef<
  HTMLParagraphElement,
  QuestionnaireErrorProps
>(({ className, ...props }, ref) => {
  const { errors } = useQuestionnaire();
  const { name, errorId } = useQuestion();
  if (!errors[name]) return null;
  return (
    <p
      ref={ref}
      id={errorId}
      role="alert"
      className={cx("sora-questionnaire__error", className)}
      {...props}
    >
      {errors[name]}
    </p>
  );
});
QuestionnaireError.displayName = "QuestionnaireError";

export const QuestionnaireProgress = forwardRef<
  HTMLDivElement,
  QuestionnaireProgressProps
>(({ className, children, ...props }, ref) => {
  const { items, index } = useQuestionnaire();
  return (
    <div
      ref={ref}
      className={cx("sora-questionnaire__progress", className)}
      {...props}
    >
      <span aria-live="polite">
        {children ?? `Question ${index + 1} of ${items.length}`}
      </span>
      <span className="sora-questionnaire__steps" aria-hidden="true">
        {items.map((item, i) => (
          <span key={item.name} data-done={i <= index || undefined} />
        ))}
      </span>
    </div>
  );
});
QuestionnaireProgress.displayName = "QuestionnaireProgress";

export const QuestionnairePrevious = forwardRef<
  HTMLButtonElement,
  QuestionnairePreviousProps
>(({ onClick, className, children = "Previous", ...props }, ref) => {
  const { index, goTo } = useQuestionnaire();
  return (
    <Button
      ref={ref}
      variant="outline"
      disabled={index === 0}
      onClick={chain(onClick, () => goTo(index - 1))}
      className={cx("sora-questionnaire__previous", className)}
      {...props}
    >
      {children}
    </Button>
  );
});
QuestionnairePrevious.displayName = "QuestionnairePrevious";

/** Shown only for questions that are not required. */
export const QuestionnaireSkip = forwardRef<
  HTMLButtonElement,
  QuestionnaireSkipProps
>(({ onClick, children = "Skip", ...props }, ref) => {
  const { items, index, skip } = useQuestionnaire();
  if (items[index]?.required) return null;
  return (
    <Button ref={ref} variant="ghost" onClick={chain(onClick, skip)} {...props}>
      {children}
    </Button>
  );
});
QuestionnaireSkip.displayName = "QuestionnaireSkip";

export const QuestionnaireNext = forwardRef<
  HTMLButtonElement,
  QuestionnaireNextProps
>(({ children = "Next", ...props }, ref) => {
  const { items, index } = useQuestionnaire();
  if (index === items.length - 1) return null;
  return (
    <Button ref={ref} type="submit" {...props}>
      {children}
    </Button>
  );
});
QuestionnaireNext.displayName = "QuestionnaireNext";

export const QuestionnaireSubmit = forwardRef<
  HTMLButtonElement,
  QuestionnaireSubmitProps
>(({ children = "Submit", ...props }, ref) => {
  const { items, index } = useQuestionnaire();
  if (index !== items.length - 1) return null;
  return (
    <Button ref={ref} type="submit" {...props}>
      {children}
    </Button>
  );
});
QuestionnaireSubmit.displayName = "QuestionnaireSubmit";
