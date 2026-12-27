import { Button, Textarea } from "@soraui/react";

export default function TextareaWithButtonExample() {
  return (
    <form
      onSubmit={(event) => event.preventDefault()}
      style={{
        display: "grid",
        gap: "0.5rem",
        width: "100%",
        maxWidth: "360px",
      }}
    >
      <Textarea aria-label="Message" placeholder="Write a message" />
      <Button type="submit">Send message</Button>
    </form>
  );
}
