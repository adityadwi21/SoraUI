import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "@soraui/react";

const questions = [{ name: "source", required: true }];

export default function QuestionnaireFreeformExample() {
  return (
    <Questionnaire
      items={questions}
      onSubmit={(event) => event.preventDefault()}
      style={{ maxWidth: "28rem" }}
    >
      <QuestionnaireItem name="source">
        <QuestionnaireTitle>How did you find us?</QuestionnaireTitle>
        <QuestionnaireDescription>
          Choose one, or type your own.
        </QuestionnaireDescription>
        <QuestionnaireChoices>
          <QuestionnaireChoice value="friend">
            From a friend
          </QuestionnaireChoice>
          <QuestionnaireChoice value="search">Search</QuestionnaireChoice>
          <QuestionnaireInput
            aria-label="Something else"
            placeholder="Something else..."
          />
        </QuestionnaireChoices>
        <QuestionnaireError />
      </QuestionnaireItem>
      <QuestionnaireActions>
        <QuestionnaireSubmit />
      </QuestionnaireActions>
    </Questionnaire>
  );
}
