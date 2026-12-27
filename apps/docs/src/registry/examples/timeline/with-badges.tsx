import { Badge, Timeline, TimelineItem } from "@soraui/react";

export default function TimelineWithBadgesExample() {
  return (
    <Timeline>
      <TimelineItem active>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.875rem",
          }}
        >
          Refund approved{" "}
          <Badge variant="success" size="sm">
            Done
          </Badge>
        </div>
      </TimelineItem>
      <TimelineItem>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            fontSize: "0.875rem",
          }}
        >
          Item checked by the store{" "}
          <Badge variant="outline" size="sm">
            Rina
          </Badge>
        </div>
      </TimelineItem>
      <TimelineItem>
        <div style={{ fontSize: "0.875rem" }}>Return requested</div>
      </TimelineItem>
    </Timeline>
  );
}
