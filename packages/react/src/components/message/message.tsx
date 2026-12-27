import { createPart } from "../../utils/part";
import type {
  MessageAvatarProps,
  MessageContentProps,
  MessageFooterProps,
  MessageGroupProps,
  MessageHeaderProps,
  MessageProps,
} from "./message.types";

export const Message = createPart<MessageProps, HTMLDivElement>(
  "Message",
  "div",
  "sora-message",
  { align: "start" },
);
export const MessageGroup = createPart<MessageGroupProps, HTMLDivElement>(
  "MessageGroup",
  "div",
  "sora-message-group",
);
/** Left empty, it keeps a message in line with the ones that have an avatar. */
export const MessageAvatar = createPart<MessageAvatarProps, HTMLDivElement>(
  "MessageAvatar",
  "div",
  "sora-message__avatar",
);
export const MessageContent = createPart<MessageContentProps, HTMLDivElement>(
  "MessageContent",
  "div",
  "sora-message__content",
);
export const MessageHeader = createPart<MessageHeaderProps, HTMLDivElement>(
  "MessageHeader",
  "div",
  "sora-message__header",
);
export const MessageFooter = createPart<MessageFooterProps, HTMLDivElement>(
  "MessageFooter",
  "div",
  "sora-message__footer",
);
