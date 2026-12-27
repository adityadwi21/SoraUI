import { CircleCheck } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  DirectionProvider,
} from "@soraui/react";

export default function AlertRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Alert style={{ maxWidth: "28rem" }}>
        <CircleCheck size={16} />
        <AlertTitle>تم الدفع بنجاح</AlertTitle>
        <AlertDescription>
          أرسلنا الإيصال إلى بريدك الإلكتروني.
        </AlertDescription>
      </Alert>
    </DirectionProvider>
  );
}
