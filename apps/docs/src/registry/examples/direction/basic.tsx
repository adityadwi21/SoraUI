import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  DirectionProvider,
  Field,
  FieldLabel,
  Input,
} from "@soraui/react";

export default function DirectionBasicExample() {
  return (
    <DirectionProvider dir="rtl">
      <Card style={{ width: "100%", maxWidth: "24rem" }}>
        <CardHeader>
          <CardTitle>تسجيل الدخول</CardTitle>
          <CardDescription>أدخل بريدك الإلكتروني للمتابعة</CardDescription>
        </CardHeader>
        <CardContent>
          <Field>
            <FieldLabel htmlFor="rtl-email">البريد الإلكتروني</FieldLabel>
            <Input id="rtl-email" type="email" />
          </Field>
        </CardContent>
        <CardFooter>
          <Button>متابعة</Button>
        </CardFooter>
      </Card>
    </DirectionProvider>
  );
}
