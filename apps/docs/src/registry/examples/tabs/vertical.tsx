import { Tabs, TabsContent, TabsList, TabsTrigger } from "@soraui/react";

export default function TabsVerticalExample() {
  return (
    <Tabs
      defaultValue="account"
      orientation="vertical"
      style={{ width: "100%", maxWidth: "440px" }}
    >
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="alerts">Alerts</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Change your name and photo.</TabsContent>
      <TabsContent value="password">Last changed in March.</TabsContent>
      <TabsContent value="alerts">Email only.</TabsContent>
    </Tabs>
  );
}
