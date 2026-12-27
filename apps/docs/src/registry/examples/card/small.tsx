import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Progress,
} from "@soraui/react";

export default function CardSmallExample() {
  return (
    <Card size="sm" style={{ width: "100%", maxWidth: "320px" }}>
      <CardHeader>
        <CardTitle>Storage</CardTitle>
        <CardDescription>7.2 of 10 GB used</CardDescription>
      </CardHeader>
      <CardContent>
        <Progress value={72} aria-label="Storage used" />
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" style={{ width: "100%" }}>
          Free up space
        </Button>
      </CardFooter>
    </Card>
  );
}
