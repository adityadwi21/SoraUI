import { GitBranch, RotateCcw } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "@soraui/react";

export default function MarkerLinkExample() {
  return (
    <div style={{ display: "grid", gap: "1rem" }}>
      <Marker asChild>
        <a href="#changes">
          <MarkerIcon>
            <GitBranch size={14} />
          </MarkerIcon>
          <MarkerContent>Opened a branch</MarkerContent>
        </a>
      </Marker>
      <Marker asChild>
        <button type="button">
          <MarkerIcon>
            <RotateCcw size={14} />
          </MarkerIcon>
          <MarkerContent>Undo the last change</MarkerContent>
        </button>
      </Marker>
    </div>
  );
}
