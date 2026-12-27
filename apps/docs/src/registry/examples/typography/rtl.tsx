import { DirectionProvider, Typography } from "@soraui/react";

export default function TypographyRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <article>
        <Typography variant="h2">القهوة في المنزل</Typography>
        <Typography variant="body">
          استخدم ماءً نقيًا وقهوة مطحونة حديثًا.
        </Typography>
      </article>
    </DirectionProvider>
  );
}
