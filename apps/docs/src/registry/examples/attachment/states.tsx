import {
  Attachment,
  AttachmentIcon,
  AttachmentInfo,
  AttachmentItem,
  AttachmentName,
  AttachmentSize,
} from "@soraui/react";

export default function AttachmentStatesExample() {
  return (
    <Attachment style={{ width: "100%", maxWidth: "380px" }}>
      <AttachmentItem loading>
        <AttachmentIcon type="spinner" />
        <AttachmentInfo>
          <AttachmentName>stock-march.csv</AttachmentName>
          <AttachmentSize status="uploading">Uploading, 60%</AttachmentSize>
        </AttachmentInfo>
      </AttachmentItem>
      <AttachmentItem>
        <AttachmentIcon type="pdf" />
        <AttachmentInfo>
          <AttachmentName>invoice-041.pdf</AttachmentName>
          <AttachmentSize status="completed">240 KB</AttachmentSize>
        </AttachmentInfo>
      </AttachmentItem>
      <AttachmentItem>
        <AttachmentIcon type="video" />
        <AttachmentInfo>
          <AttachmentName>shop-tour.mov</AttachmentName>
          <AttachmentSize status="error">Larger than 50 MB</AttachmentSize>
        </AttachmentInfo>
      </AttachmentItem>
    </Attachment>
  );
}
