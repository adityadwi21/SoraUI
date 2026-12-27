import { Marker, MarkerContent, MarkerIcon, Spinner } from "@soraui/react";

export default function MarkerStatusExample() {
  return (
    <Marker role="status">
      <MarkerIcon>
        <Spinner size={14} aria-hidden="true" />
      </MarkerIcon>
      <MarkerContent shimmer>Reading the menu...</MarkerContent>
    </Marker>
  );
}
