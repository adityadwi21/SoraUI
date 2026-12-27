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

export default function CardRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Card style={{ width: "100%", maxWidth: "22rem" }}>
        <CardHeader>
          <CardTitle>إنشاء حساب</CardTitle>
          <CardDescription>أدخل بياناتك للبدء</CardDescription>
        </CardHeader>
        <CardContent>
          <Field>
            <FieldLabel htmlFor="card-rtl-name">الاسم</FieldLabel>
            <Input id="card-rtl-name" />
          </Field>
        </CardContent>
        <CardFooter>
          <Button>متابعة</Button>
        </CardFooter>
      </Card>
    </DirectionProvider>
  );
}
