import { FileUploader } from "@soraui/react";

export default function FileUploaderImagesExample() {
  return (
    <FileUploader
      accept="image/png,image/jpeg"
      maxSize={2 * 1024 * 1024}
      multiple
      promptText="Drop PNG or JPG photos, up to 2 MB each"
      style={{ maxWidth: "440px" }}
    />
  );
}
