import { CloudRain, RadioTower, Settings } from "lucide-react";
import {
  Checkbox,
  DashboardShell,
  DataTableBlock,
  FAQSection,
  FeatureGrid,
  FooterSection,
  ForgotPasswordForm,
  HeroSection,
  Input,
  InputOTP,
  LoginForm,
  MetricGrid,
  MultiStepWizard,
  OTPVerification,
  PricingTable,
  RegisterForm,
  SettingsForm,
} from "@soraui/react";
import type { BlockDoc } from "./types";
import PROPS from "./props.json";

export const BLOCK_DOCS: BlockDoc[] = [
  {
    id: "login-form",
    name: "Login Form",
    category: "auth",
    description:
      "Accessible login card with validation feedback, remember me checkbox, and OAuth slots.",
    dependencies: ["card", "input", "label", "button", "checkbox", "separator"],
    tags: ["auth", "login", "form", "card"],
    preview: { desktop: true, mobile: true },
    props: PROPS["login-form"],
    boundaryExplanation: {
      soraHandles: [
        "Form layout & card styling",
        "Local validation error banner",
        "Password field formatting",
        "Loading state spinner on button",
        "Keyboard submit & focus navigation",
      ],
      consumerHandles: [
        "Authentication API endpoint calls",
        "Session & token management",
        "OAuth redirect / SDK triggers",
        "Post-login routing",
      ],
    },
    code: `<LoginForm
  socialProviders={[
    { id: "google", label: "Continue with Google" },
    { id: "github", label: "Continue with GitHub" },
  ]}
  onSubmit={(data) => console.log(data.email)}
  onSocialLogin={(provider) => console.log(provider)}
/>`,
    render: () => (
      <div style={{ maxWidth: "440px", margin: "0 auto" }}>
        <LoginForm
          socialProviders={[
            { id: "google", label: "Continue with Google" },
            { id: "github", label: "Continue with GitHub" },
          ]}
        />
      </div>
    ),
  },
  {
    id: "register-form",
    name: "Register Form",
    category: "auth",
    description:
      "Sign-up card with real-time password strength meter and terms acceptance checkbox.",
    dependencies: [
      "card",
      "input",
      "label",
      "button",
      "checkbox",
      "separator",
      "progress",
    ],
    tags: ["auth", "register", "signup", "form"],
    preview: { desktop: true, mobile: true },
    props: PROPS["register-form"],
    boundaryExplanation: {
      soraHandles: [
        "Full layout and inputs",
        "Live password strength indicator",
        "Terms checkbox enforcement UI",
        "Focus management and a11y alerts",
      ],
      consumerHandles: [
        "User creation backend API",
        "Email verification workflows",
        "Password hashing/storage",
        "User redirection",
      ],
    },
    code: `<RegisterForm onSubmit={(data) => console.log(data.email)} />`,
    render: () => (
      <div style={{ maxWidth: "440px", margin: "0 auto" }}>
        <RegisterForm />
      </div>
    ),
  },
  {
    id: "forgot-password-form",
    name: "Forgot Password Form",
    category: "auth",
    description:
      "Password reset request card with success notification and back link.",
    dependencies: ["card", "input", "label", "button"],
    tags: ["auth", "password", "reset", "form"],
    preview: { desktop: true, mobile: true },
    props: PROPS["forgot-password-form"],
    boundaryExplanation: {
      soraHandles: [
        "Email field validation UI",
        "Success banner switch",
        "Loading state",
        "Back-to-login navigation trigger",
      ],
      consumerHandles: [
        "Password reset email dispatcher API",
        "Token generation & expiration",
      ],
    },
    code: `<ForgotPasswordForm onSubmit={(email) => console.log(email)} />`,
    render: () => (
      <div style={{ maxWidth: "440px", margin: "0 auto" }}>
        <ForgotPasswordForm />
      </div>
    ),
  },
  {
    id: "otp-verification",
    name: "OTP Verification",
    category: "auth",
    description:
      "Two-factor authentication PIN code entry card with auto-advance and resend action.",
    dependencies: ["card", "input-otp", "button"],
    tags: ["auth", "otp", "2fa", "security"],
    preview: { desktop: true, mobile: true },
    props: PROPS["otp-verification"],
    boundaryExplanation: {
      soraHandles: [
        "Slot-by-slot PIN auto-advance",
        "Clipboard paste distribution",
        "Button activation on complete entry",
      ],
      consumerHandles: [
        "2FA token verification API",
        "SMS/Email gateway triggers",
      ],
    },
    code: `<OTPVerification
  recipient="rina@example.com"
  onVerify={(code) => console.log(code)}
  onResend={() => console.log("Send a new code")}
/>`,
    render: () => (
      <div style={{ maxWidth: "440px", margin: "0 auto" }}>
        <OTPVerification recipient="rina@example.com" />
      </div>
    ),
  },
  {
    id: "dashboard-shell",
    name: "Dashboard Shell",
    category: "dashboard",
    description:
      "Responsive dashboard shell with collapsible sidebar, topbar, and user profile menu.",
    dependencies: ["button", "avatar", "dropdown"],
    tags: ["dashboard", "shell", "sidebar", "layout"],
    preview: { desktop: true, mobile: true },
    props: PROPS["dashboard-shell"],
    boundaryExplanation: {
      soraHandles: [
        "Sidebar collapsing and tablet/mobile toggling",
        "Active route badge highlights",
        "User profile dropdown menu",
        "Consistent layout grid",
      ],
      consumerHandles: [
        "Client router transitions",
        "Permission checks & menu filtering",
        "User auth logout logic",
      ],
    },
    code: `<DashboardShell
  brand="Awan"
  user={{ name: "Rina Sari", email: "rina@example.com" }}
  navigation={[
    { id: "stations", label: "Stations", icon: <RadioTower size={18} />, active: true },
    { id: "warnings", label: "Warnings", icon: <CloudRain size={18} />, badge: 2 },
    { id: "settings", label: "Settings", icon: <Settings size={18} /> },
  ]}
  onNavigate={(item) => console.log(item.id)}
>
  <p>12 of 14 stations reported in the last hour.</p>
</DashboardShell>`,
    render: () => (
      <div
        style={{
          height: "420px",
          overflow: "auto",
          border: "1px solid var(--ui-border)",
          borderRadius: "var(--ui-radius)",
        }}
      >
        <DashboardShell
          brand="Awan"
          user={{ name: "Rina Sari", email: "rina@example.com" }}
          navigation={[
            {
              id: "stations",
              label: "Stations",
              icon: <RadioTower size={18} />,
              active: true,
            },
            {
              id: "warnings",
              label: "Warnings",
              icon: <CloudRain size={18} />,
              badge: 2,
            },
            { id: "settings", label: "Settings", icon: <Settings size={18} /> },
          ]}
        >
          <p>12 of 14 stations reported in the last hour.</p>
        </DashboardShell>
      </div>
    ),
  },
  {
    id: "metric-grid",
    name: "Metric Grid",
    category: "dashboard",
    description:
      "Responsive KPI statistic grid with trend direction indicators and comparison periods.",
    dependencies: ["card", "statistic"],
    tags: ["dashboard", "metrics", "stats", "kpi"],
    preview: { desktop: true, mobile: true },
    props: PROPS["metric-grid"],
    boundaryExplanation: {
      soraHandles: [
        "Responsive auto-fit card grid",
        "Up/Down trend pills styling",
        "Card shadow and token colors",
      ],
      consumerHandles: [
        "Metric aggregation & telemetry fetching",
        "Date range filtering",
      ],
    },
    code: `<MetricGrid
  items={[
    {
      label: "Stations online",
      value: "12 of 14",
      trend: { value: "2 fewer", direction: "down" },
      comparison: "than yesterday",
    },
    {
      label: "Rain today",
      value: "27.3 mm",
      trend: { value: "9.1 mm more", direction: "up" },
      comparison: "than yesterday",
    },
    { label: "Warnings sent", value: 2, comparison: "since midnight" },
    { label: "Readings stored", value: "1,728", comparison: "since midnight" },
  ]}
/>`,
    render: () => (
      <MetricGrid
        items={[
          {
            label: "Stations online",
            value: "12 of 14",
            trend: { value: "2 fewer", direction: "down" },
            comparison: "than yesterday",
          },
          {
            label: "Rain today",
            value: "27.3 mm",
            trend: { value: "9.1 mm more", direction: "up" },
            comparison: "than yesterday",
          },
          { label: "Warnings sent", value: 2, comparison: "since midnight" },
          {
            label: "Readings stored",
            value: "1,728",
            comparison: "since midnight",
          },
        ]}
      />
    ),
  },
  {
    id: "data-table-block",
    name: "Data Table Block",
    category: "dashboard",
    description:
      "Interactive data table shell with search filtering, selection, bulk actions, and pagination.",
    dependencies: ["card", "input", "button", "data-table", "pagination"],
    tags: ["dashboard", "table", "crud", "pagination", "search"],
    preview: { desktop: true, mobile: true },
    props: PROPS["data-table-block"],
    boundaryExplanation: {
      soraHandles: [
        "Search toolbar & input UI",
        "Row selection checkboxes",
        "Bulk action toolbar trigger",
        "Pagination controls",
      ],
      consumerHandles: [
        "SQL / Database queries",
        "Server-side search execution",
        "Record deletion endpoints",
        "CSV export generator",
      ],
    },
    code: `<DataTableBlock
  title="Stations"
  description="Everything that reports to this account."
  columns={[
    { accessorKey: "name", header: "Station", sortable: true },
    { accessorKey: "city", header: "City", sortable: true },
    { accessorKey: "status", header: "Status" },
  ]}
  data={[
    { id: "1", name: "Kemayoran", city: "Jakarta", status: "Online" },
    { id: "2", name: "Juanda", city: "Surabaya", status: "Online" },
    { id: "3", name: "Ngurah Rai", city: "Denpasar", status: "Low battery" },
  ]}
  onExport={() => console.log("Export")}
/>`,
    render: () => (
      <DataTableBlock
        title="Stations"
        description="Everything that reports to this account."
        columns={[
          { accessorKey: "name", header: "Station", sortable: true },
          { accessorKey: "city", header: "City", sortable: true },
          { accessorKey: "status", header: "Status" },
        ]}
        data={[
          { id: "1", name: "Kemayoran", city: "Jakarta", status: "Online" },
          { id: "2", name: "Juanda", city: "Surabaya", status: "Online" },
          {
            id: "3",
            name: "Ngurah Rai",
            city: "Denpasar",
            status: "Low battery",
          },
        ]}
      />
    ),
  },
  {
    id: "hero-section",
    name: "Hero Section",
    category: "marketing",
    description:
      "Headline, supporting text and up to two actions, with room for a screenshot.",
    dependencies: ["button", "badge"],
    tags: ["marketing", "hero", "landing", "cta"],
    preview: { desktop: true, mobile: true },
    props: PROPS["hero-section"],
    boundaryExplanation: {
      soraHandles: [
        "Optional line above the headline",
        "Typography scale clamp",
        "Dual CTA alignment",
        "Showcase container wrapping",
      ],
      consumerHandles: [
        "Product messaging copy",
        "Analytics CTA tracking",
        "Marketing funnel URLs",
      ],
    },
    code: `<HeroSection
  title="Know when the rain reaches your street"
  description="Awan reads the rain gauges in your city every ten minutes and warns you before the water rises."
  primaryCta={{ label: "Find my station", href: "#stations" }}
  secondaryCta={{ label: "See the prices", href: "#pricing" }}
/>`,
    render: () => (
      <HeroSection
        title="Know when the rain reaches your street"
        description="Awan reads the rain gauges in your city every ten minutes and warns you before the water rises."
        primaryCta={{ label: "Find my station", href: "#stations" }}
        secondaryCta={{ label: "See the prices", href: "#pricing" }}
      />
    ),
  },
  {
    id: "feature-grid",
    name: "Feature Grid",
    category: "marketing",
    description:
      "Responsive multi-column feature showcase grid with icon badges.",
    dependencies: ["card", "badge"],
    tags: ["marketing", "features", "grid"],
    preview: { desktop: true, mobile: true },
    props: PROPS["feature-grid"],
    boundaryExplanation: {
      soraHandles: [
        "Responsive CSS grid layout",
        "Icon container styling with accent tokens",
        "Equal card heights",
      ],
      consumerHandles: [
        "Feature descriptions & copywriting",
        "Custom iconography",
      ],
    },
    code: `<FeatureGrid
  title="What a station gives you"
  features={[
    {
      id: "readings",
      title: "A reading every ten minutes",
      description: "Rain, temperature, humidity and wind, kept for five years.",
    },
    {
      id: "warnings",
      title: "Warnings you set yourself",
      description: "Pick an amount of rain. You get a message when it is reached.",
    },
    {
      id: "offline",
      title: "No gaps when the network drops",
      description: "The station stores readings and sends them when it is back.",
    },
  ]}
/>`,
    render: () => (
      <FeatureGrid
        title="What a station gives you"
        features={[
          {
            id: "readings",
            title: "A reading every ten minutes",
            description:
              "Rain, temperature, humidity and wind, kept for five years.",
          },
          {
            id: "warnings",
            title: "Warnings you set yourself",
            description:
              "Pick an amount of rain. You get a message when it is reached.",
          },
          {
            id: "offline",
            title: "No gaps when the network drops",
            description:
              "The station stores readings and sends them when it is back.",
          },
        ]}
      />
    ),
  },
  {
    id: "pricing-table",
    name: "Pricing Table",
    category: "marketing",
    description:
      "Tiered pricing table with monthly/annual switch toggle and feature checklists.",
    dependencies: ["card", "button", "badge", "switch"],
    tags: ["marketing", "pricing", "plans", "tier"],
    preview: { desktop: true, mobile: true },
    props: PROPS["pricing-table"],
    boundaryExplanation: {
      soraHandles: [
        "Billing interval switch UI",
        "Highlighting popular tiers with primary border",
        "Checkmark feature lists",
        "Responsive columns",
      ],
      consumerHandles: [
        "Stripe / payment checkout redirection",
        "Subscription price calculation",
        "Currency formatting",
      ],
    },
    code: `<PricingTable
  plans={[
    {
      id: "home",
      name: "Home",
      price: "Rp 0",
      features: ["1 station", "30 days of history"],
    },
    {
      id: "school",
      name: "School",
      price: "Rp 90.000",
      period: "month",
      popular: true,
      features: ["5 stations", "5 years of history", "CSV export"],
    },
    {
      id: "city",
      name: "City",
      price: "Rp 750.000",
      period: "month",
      features: ["100 stations", "All history", "API access"],
    },
  ]}
  onSelectPlan={(plan) => console.log(plan.id)}
/>`,
    render: () => (
      <PricingTable
        plans={[
          {
            id: "home",
            name: "Home",
            price: "Rp 0",
            features: ["1 station", "30 days of history"],
          },
          {
            id: "school",
            name: "School",
            price: "Rp 90.000",
            period: "month",
            popular: true,
            features: ["5 stations", "5 years of history", "CSV export"],
          },
          {
            id: "city",
            name: "City",
            price: "Rp 750.000",
            period: "month",
            features: ["100 stations", "All history", "API access"],
          },
        ]}
      />
    ),
  },
  {
    id: "faq-section",
    name: "FAQ Section",
    category: "marketing",
    description: "Frequently asked questions accordion block.",
    dependencies: ["accordion"],
    tags: ["marketing", "faq", "accordion"],
    preview: { desktop: true, mobile: true },
    props: PROPS["faq-section"],
    boundaryExplanation: {
      soraHandles: [
        "Collapsible accordion triggers",
        "Accessible ARIA expanded states",
        "Open and close transition",
      ],
      consumerHandles: [
        "Product Q&A copywriting",
        "Search / category filtering",
      ],
    },
    code: `<FAQSection
  items={[
    {
      id: "own-station",
      question: "Can I connect a station I already have?",
      answer: "Yes, if it can send its readings over MQTT or HTTP.",
    },
    {
      id: "power",
      question: "How long does the battery last?",
      answer: "About four months. With the solar panel you do not need to charge it.",
    },
  ]}
/>`,
    render: () => (
      <FAQSection
        items={[
          {
            id: "own-station",
            question: "Can I connect a station I already have?",
            answer: "Yes, if it can send its readings over MQTT or HTTP.",
          },
          {
            id: "power",
            question: "How long does the battery last?",
            answer:
              "About four months. With the solar panel you do not need to charge it.",
          },
        ]}
      />
    ),
  },
  {
    id: "footer-section",
    name: "Footer Section",
    category: "marketing",
    description:
      "Responsive page footer with brand identity, newsletter subscription, and link columns.",
    dependencies: ["input", "button", "separator"],
    tags: ["marketing", "footer", "newsletter"],
    preview: { desktop: true, mobile: true },
    props: PROPS["footer-section"],
    boundaryExplanation: {
      soraHandles: [
        "Multi-column link grid",
        "Newsletter input & button alignment",
        "Copyright footer divider",
      ],
      consumerHandles: [
        "Mailing list API subscription",
        "Privacy & Terms link routing",
      ],
    },
    code: `<FooterSection
  brand="Awan"
  description="Rain readings from stations near you."
  copyright="© 2026 Awan"
  columns={[
    {
      title: "Product",
      links: [
        { label: "Stations", href: "#stations" },
        { label: "Prices", href: "#pricing" },
      ],
    },
    { title: "Help", links: [{ label: "Set up a station", href: "#setup" }] },
  ]}
  newsletter={{ title: "Monthly rain report" }}
  onNewsletterSubmit={(email) => console.log(email)}
/>`,
    render: () => (
      <FooterSection
        brand="Awan"
        description="Rain readings from stations near you."
        copyright="© 2026 Awan"
        columns={[
          {
            title: "Product",
            links: [
              { label: "Stations", href: "#stations" },
              { label: "Prices", href: "#pricing" },
            ],
          },
          {
            title: "Help",
            links: [{ label: "Set up a station", href: "#setup" }],
          },
        ]}
        newsletter={{ title: "Monthly rain report" }}
      />
    ),
  },
  {
    id: "multi-step-wizard",
    name: "Multi-Step Wizard",
    category: "forms",
    description:
      "Multi-step form wizard with progress stepper and back/next navigation.",
    dependencies: ["card", "stepper", "button"],
    tags: ["forms", "wizard", "stepper", "flow"],
    preview: { desktop: true, mobile: true },
    props: PROPS["multi-step-wizard"],
    boundaryExplanation: {
      soraHandles: [
        "Step number tracker header",
        "Next/Back step transition state",
        "Button disabled states",
      ],
      consumerHandles: [
        "Draft state preservation",
        "Step-by-step API validation",
        "Final checkout or account submission",
      ],
    },
    code: `<MultiStepWizard
  steps={[
    {
      id: "pair",
      title: "Pair",
      description: "Enter the code on the back of the station.",
      component: <InputOTP length={6} aria-label="Pairing code" />,
    },
    {
      id: "place",
      title: "Place",
      description: "Name the place where the station stands.",
      component: <Input aria-label="Name" defaultValue="Kemayoran roof" />,
    },
    {
      id: "warn",
      title: "Warn",
      description: "Choose when you want a message.",
      component: <Checkbox defaultChecked>More than 5 mm in an hour</Checkbox>,
    },
  ]}
  onComplete={() => console.log("Station added")}
/>`,
    render: () => (
      <MultiStepWizard
        steps={[
          {
            id: "pair",
            title: "Pair",
            description: "Enter the code on the back of the station.",
            component: <InputOTP length={6} aria-label="Pairing code" />,
          },
          {
            id: "place",
            title: "Place",
            description: "Name the place where the station stands.",
            component: (
              <Input aria-label="Name" defaultValue="Kemayoran roof" />
            ),
          },
          {
            id: "warn",
            title: "Warn",
            description: "Choose when you want a message.",
            component: (
              <Checkbox defaultChecked>More than 5 mm in an hour</Checkbox>
            ),
          },
        ]}
      />
    ),
  },
  {
    id: "settings-form",
    name: "Settings Form",
    category: "forms",
    description:
      "Tabbed account settings form with switches, avatar upload, and security fields.",
    dependencies: [
      "card",
      "tabs",
      "input",
      "label",
      "button",
      "switch",
      "avatar",
    ],
    tags: ["forms", "settings", "profile", "account"],
    preview: { desktop: true, mobile: true },
    props: PROPS["settings-form"],
    boundaryExplanation: {
      soraHandles: [
        "General/Notifications/Security tabs switching",
        "Form input layout & switches",
        "Success message confirmation",
      ],
      consumerHandles: [
        "Profile update mutation API",
        "Avatar image upload to CDN",
        "Password hashing & security verification",
      ],
    },
    code: `<SettingsForm
  initialData={{ name: "Rina Sari", email: "rina@example.com" }}
  onSave={(data) => console.log(data)}
/>`,
    render: () => (
      <SettingsForm
        initialData={{ name: "Rina Sari", email: "rina@example.com" }}
      />
    ),
  },
];
