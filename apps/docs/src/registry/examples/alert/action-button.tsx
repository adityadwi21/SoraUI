import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  Button,
} from "@soraui/react";

export default function AlertActionButtonExample() {
  return (
    <Alert style={{ maxWidth: "32rem" }}>
      <AlertTitle>Dark mode is available</AlertTitle>
      <AlertDescription>You can turn it on in your profile.</AlertDescription>
      <AlertAction>
        <Button size="sm" variant="outline">
          Turn on
        </Button>
      </AlertAction>
    </Alert>
  );
}
