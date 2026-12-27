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

const questions = [{ name: "size", required: true }];

export default function QuestionnaireShortcutsExample() {
  return (
    <Questionnaire
      items={questions}
      shortcuts="letters"
      onSubmit={(event) => event.preventDefault()}
      style={{ maxWidth: "28rem" }}
    >
      <QuestionnaireItem name="size">
        <QuestionnaireTitle>Which size?</QuestionnaireTitle>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="s">Small</QuestionnaireChoice>
          <QuestionnaireChoice value="m">Medium</QuestionnaireChoice>
          <QuestionnaireChoice value="l">Large</QuestionnaireChoice>
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  );
}
