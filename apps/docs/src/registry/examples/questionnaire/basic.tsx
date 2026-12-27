import { useState } from "react";
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@soraui/react";

const questions = [
  {
    name: "drink",
    title: "What do you usually order?",
    required: true,
    choices: [
      { value: "coffee", label: "Coffee" },
      { value: "tea", label: "Tea" },
      { value: "juice", label: "Juice" },
    ],
  },
  {
    name: "extras",
    title: "Which extras do you like?",
    multiple: true,
    choices: [
      { value: "milk", label: "Milk" },
      { value: "sugar", label: "Palm sugar" },
      { value: "ice", label: "Ice" },
    ],
  },
];

export default function QuestionnaireBasicExample() {
  const [answers, setAnswers] = useState("");

  return (
    <div style={{ width: "100%", maxWidth: "28rem" }}>
      <Questionnaire
        items={questions}
        onSubmit={(event) => {
          event.preventDefault();
          setAnswers(
            [...new FormData(event.currentTarget).values()].join(", "),
          );
        }}
      >
        <QuestionnaireProgress />
        {questions.map(({ name, title, choices }) => (
          <QuestionnaireItem key={name} name={name}>
            <QuestionnaireTitle>{title}</QuestionnaireTitle>
            <QuestionnaireChoices>
              {choices.map(({ value, label }) => (
                <QuestionnaireChoice key={value} value={value}>
                  {label}
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
        ))}
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext />
          <QuestionnaireSubmit />
        </QuestionnaireActions>
      </Questionnaire>
      <p role="status" style={{ fontSize: "0.875rem" }}>
        {answers && `You answered: ${answers}`}
      </p>
    </div>
  );
}
