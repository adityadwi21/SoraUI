import { Code, Eye } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@soraui/react";

export default function TabsIconsExample() {
  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview">
          <Eye size={16} /> Preview
        </TabsTrigger>
        <TabsTrigger value="code">
          <Code size={16} /> Code
        </TabsTrigger>
      </TabsList>
      <TabsContent value="preview">The rendered page.</TabsContent>
      <TabsContent value="code">The source of the page.</TabsContent>
    </Tabs>
  );
}
