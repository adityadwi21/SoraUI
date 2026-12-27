import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@soraui/react";

export default function CardLoginExample() {
  return (
    <Card style={{ width: "100%", maxWidth: "360px" }}>
      <CardHeader>
        <CardTitle>Log in to your account</CardTitle>
        <CardDescription>Use the email you signed up with.</CardDescription>
        <CardAction>
          <Button variant="link" size="sm">
            Sign up
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form
          id="card-login"
          onSubmit={(event) => event.preventDefault()}
          style={{ display: "grid", gap: "1rem" }}
        >
          <div style={{ display: "grid", gap: "0.5rem" }}>
            <Label htmlFor="card-email">Email</Label>
            <Input id="card-email" type="email" autoComplete="email" required />
          </div>
          <div style={{ display: "grid", gap: "0.5rem" }}>
            <Label htmlFor="card-password">Password</Label>
            <Input
              id="card-password"
              type="password"
              autoComplete="current-password"
              required
            />
          </div>
        </form>
      </CardContent>
      <CardFooter>
        <Button type="submit" form="card-login" style={{ width: "100%" }}>
          Log in
        </Button>
      </CardFooter>
    </Card>
  );
}
