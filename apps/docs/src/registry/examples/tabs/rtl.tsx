import {
  DirectionProvider,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@soraui/react";

export default function TabsRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Tabs defaultValue="account" style={{ width: "100%", maxWidth: "24rem" }}>
        <TabsList>
          <TabsTrigger value="account">الحساب</TabsTrigger>
          <TabsTrigger value="password">كلمة المرور</TabsTrigger>
        </TabsList>
        <TabsContent value="account">غيّر بيانات حسابك هنا.</TabsContent>
        <TabsContent value="password">اختر كلمة مرور جديدة.</TabsContent>
      </Tabs>
    </DirectionProvider>
  );
}
