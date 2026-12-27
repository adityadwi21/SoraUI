import { useState } from "react";
import { Button } from "@soraui/react";

export default function ButtonLoading() {
  const [saving, setSaving] = useState(false);

  function save() {
    setSaving(true);
    setTimeout(() => setSaving(false), 2000);
  }

  return (
    <Button loading={saving} onClick={save}>
      {saving ? "Saving" : "Save changes"}
    </Button>
  );
}
