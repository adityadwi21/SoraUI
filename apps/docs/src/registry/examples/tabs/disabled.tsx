import { Tabs, TabsContent, TabsList, TabsTrigger } from "@soraui/react";

export default function TabsDisabledExample() {
  return (
    <Tabs defaultValue="home">
      <TabsList>
        <TabsTrigger value="home">Home</TabsTrigger>
        <TabsTrigger value="reports" disabled>
          Reports
        </TabsTrigger>
      </TabsList>
      <TabsContent value="home">Reports open after the first sale.</TabsContent>
    </Tabs>
  );
}
