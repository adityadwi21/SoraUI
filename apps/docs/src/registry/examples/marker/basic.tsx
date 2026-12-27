import { Search } from "lucide-react";
import { Marker, MarkerContent, MarkerIcon } from "@soraui/react";

export default function MarkerBasicExample() {
  return (
    <Marker>
      <MarkerIcon>
        <Search size={14} />
      </MarkerIcon>
      <MarkerContent>Searched 4 files</MarkerContent>
    </Marker>
  );
}
