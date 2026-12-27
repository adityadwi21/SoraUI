import { useState } from "react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  InputOTP,
} from "@soraui/react";

export default function InputOTPForm() {
  const [code, setCode] = useState("");

  return (
    <Card style={{ width: "100%", maxWidth: "380px" }}>
      <CardHeader>
        <CardTitle>Check your phone</CardTitle>
        <CardDescription>
          We sent a code to the number ending in 7890.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <InputOTP
          value={code}
          onValueChange={setCode}
          aria-label="Verification code"
        />
      </CardContent>
      <CardFooter>
        <Button disabled={code.length < 6} style={{ width: "100%" }}>
          Verify
        </Button>
      </CardFooter>
    </Card>
  );
}
