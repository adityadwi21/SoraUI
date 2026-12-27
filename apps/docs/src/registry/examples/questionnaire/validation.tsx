import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@soraui/react";

const questions = [{ name: "days", required: true, multiple: true }];

export default function QuestionnaireValidationExample() {
  return (
    <Questionnaire
      items={questions}
      validate={(_, answers) =>
        answers.length > 2 ? "Choose at most two days." : undefined
      }
      onSubmit={(event) => event.preventDefault()}
      style={{ maxWidth: "28rem" }}
    >
      <QuestionnaireItem name="days">
        <QuestionnaireTitle>When can we deliver?</QuestionnaireTitle>
        <QuestionnaireChoices>
          {["Monday", "Wednesday", "Friday"].map((day) => (
            <QuestionnaireChoice key={day} value={day}>
              {day}
            </QuestionnaireChoice>
          ))}
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  );
}
