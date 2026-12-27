import { FileUploader } from "@soraui/react";

export default function FileUploaderDisabledExample() {
  return (
    <FileUploader
      disabled
      promptText="Uploads open on Monday"
      style={{ maxWidth: "440px" }}
    />
  );
}
