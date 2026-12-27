import { Tabs, TabsContent, TabsList, TabsTrigger } from "@soraui/react";

export default function TabsLineExample() {
  return (
    <Tabs defaultValue="overview" style={{ width: "100%", maxWidth: "26rem" }}>
      <TabsList variant="line">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="orders">Orders</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Sales went up this week.</TabsContent>
      <TabsContent value="orders">You have 12 open orders.</TabsContent>
      <TabsContent value="reports">No reports yet.</TabsContent>
    </Tabs>
  );
}
