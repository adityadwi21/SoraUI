import { RadioTower, Settings } from "lucide-react";
import {
  DashboardPageTemplate,
  LoginPageTemplate,
  SaaSLandingPageTemplate,
  SettingsPageTemplate,
} from "@soraui/react";
import type { TemplateDoc } from "./types";

export const TEMPLATE_DOCS: TemplateDoc[] = [
  {
    id: "login-page",
    name: "Login Page Template",
    category: "auth",
    description:
      "Sign-in page with the form on one side and your brand, or a quote, on the other.",
    blocks: ["login-form"],
    dependencies: ["card", "input", "label", "button", "checkbox", "separator"],
    tags: ["auth", "login", "template", "split"],
    preview: { desktop: true, mobile: true },
    code: `<LoginPageTemplate
  brandName="Awan"
  brandTagline="Rain readings from stations near you"
  onSubmit={(data) => console.log(data.email)}
/>`,
    render: () => (
      <div
        style={{
          height: "560px",
          overflow: "auto",
          border: "1px solid var(--ui-border)",
          borderRadius: "var(--ui-radius)",
        }}
      >
        <LoginPageTemplate
          brandName="Awan"
          brandTagline="Rain readings from stations near you"
        />
      </div>
    ),
  },
  {
    id: "dashboard-page",
    name: "Dashboard Page Template",
    category: "dashboard",
    description:
      "Full dashboard page composing DashboardShell, MetricGrid, and DataTableBlock.",
    blocks: ["dashboard-shell", "metric-grid", "data-table-block"],
    dependencies: [
      "button",
      "avatar",
      "dropdown",
      "card",
      "statistic",
      "input",
      "data-table",
      "pagination",
    ],
    tags: ["dashboard", "kpi", "table", "shell", "template"],
    preview: { desktop: true, mobile: true },
    code: `<DashboardPageTemplate
  shellProps={{
    brand: "Awan",
    user: { name: "Rina Sari", email: "rina@example.com" },
    navigation: [
      { id: "stations", label: "Stations", icon: <RadioTower size={18} />, active: true },
      { id: "settings", label: "Settings", icon: <Settings size={18} /> },
    ],
  }}
  headerTitle="Stations"
  headerDescription="12 of 14 reported in the last hour."
  metricsProps={{
    columns: 2,
    items: [
      { label: "Rain today", value: "27.3 mm", comparison: "18.2 mm yesterday" },
      { label: "Warnings sent", value: 2, comparison: "since midnight" },
    ],
  }}
  tableProps={{
    title: "All stations",
    columns: [
      { accessorKey: "name", header: "Station", sortable: true },
      { accessorKey: "status", header: "Status" },
    ],
    data: [
      { id: "1", name: "Kemayoran", status: "Online" },
      { id: "2", name: "Ngurah Rai", status: "Low battery" },
    ],
  }}
/>`,
    render: () => (
      <div
        style={{
          height: "560px",
          overflow: "auto",
          border: "1px solid var(--ui-border)",
          borderRadius: "var(--ui-radius)",
        }}
      >
        <DashboardPageTemplate
          shellProps={{
            brand: "Awan",
            user: { name: "Rina Sari", email: "rina@example.com" },
            navigation: [
              {
                id: "stations",
                label: "Stations",
                icon: <RadioTower size={18} />,
                active: true,
              },
              {
                id: "settings",
                label: "Settings",
                icon: <Settings size={18} />,
              },
            ],
          }}
          headerTitle="Stations"
          headerDescription="12 of 14 reported in the last hour."
          metricsProps={{
            columns: 2,
            items: [
              {
                label: "Rain today",
                value: "27.3 mm",
                comparison: "18.2 mm yesterday",
              },
              {
                label: "Warnings sent",
                value: 2,
                comparison: "since midnight",
              },
            ],
          }}
          tableProps={{
            title: "All stations",
            columns: [
              { accessorKey: "name", header: "Station", sortable: true },
              { accessorKey: "status", header: "Status" },
            ],
            data: [
              { id: "1", name: "Kemayoran", status: "Online" },
              { id: "2", name: "Ngurah Rai", status: "Low battery" },
            ],
          }}
        />
      </div>
    ),
  },
  {
    id: "saas-landing-page",
    name: "SaaS Landing Page Template",
    category: "marketing",
    description:
      "Full marketing landing page composing HeroSection, FeatureGrid, PricingTable, FAQSection, and FooterSection.",
    blocks: [
      "hero-section",
      "feature-grid",
      "pricing-table",
      "faq-section",
      "footer-section",
    ],
    dependencies: [
      "button",
      "badge",
      "card",
      "switch",
      "accordion",
      "input",
      "separator",
    ],
    tags: ["marketing", "landing", "saas", "template"],
    preview: { desktop: true, mobile: true },
    code: `<SaaSLandingPageTemplate
  hero={{
    title: "Know when the rain reaches your street",
    description:
      "Awan reads the rain gauges in your city every ten minutes and warns you before the water rises.",
    primaryCta: { label: "Find my station", href: "#stations" },
    secondaryCta: { label: "See the prices", href: "#pricing" },
  }}
  features={{
    title: "What a station gives you",
    columns: 2,
    features: [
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
    ],
  }}
  pricing={{
    plans: [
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
    ],
  }}
  faq={{
    items: [
      {
        id: "own-station",
        question: "Can I connect a station I already have?",
        answer: "Yes, if it can send its readings over MQTT or HTTP.",
      },
    ],
  }}
  footer={{
    brand: "Awan",
    copyright: "© 2026 Awan",
    columns: [
      { title: "Product", links: [{ label: "Stations", href: "#stations" }] },
    ],
  }}
/>`,
    render: () => (
      <div
        style={{
          height: "560px",
          overflow: "auto",
          border: "1px solid var(--ui-border)",
          borderRadius: "var(--ui-radius)",
        }}
      >
        <SaaSLandingPageTemplate
          hero={{
            title: "Know when the rain reaches your street",
            description:
              "Awan reads the rain gauges in your city every ten minutes and warns you before the water rises.",
            primaryCta: { label: "Find my station", href: "#stations" },
            secondaryCta: { label: "See the prices", href: "#pricing" },
          }}
          features={{
            title: "What a station gives you",
            columns: 2,
            features: [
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
            ],
          }}
          pricing={{
            plans: [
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
            ],
          }}
          faq={{
            items: [
              {
                id: "own-station",
                question: "Can I connect a station I already have?",
                answer: "Yes, if it can send its readings over MQTT or HTTP.",
              },
            ],
          }}
          footer={{
            brand: "Awan",
            copyright: "© 2026 Awan",
            columns: [
              {
                title: "Product",
                links: [{ label: "Stations", href: "#stations" }],
              },
            ],
          }}
        />
      </div>
    ),
  },
  {
    id: "settings-page",
    name: "Settings Page Template",
    category: "settings",
    description: "Full account and preferences configuration page.",
    blocks: ["dashboard-shell", "settings-form"],
    dependencies: [
      "button",
      "avatar",
      "dropdown",
      "card",
      "tabs",
      "input",
      "label",
      "switch",
    ],
    tags: ["settings", "preferences", "profile", "template"],
    preview: { desktop: true, mobile: true },
    code: `<SettingsPageTemplate
  shellProps={{
    brand: "Awan",
    user: { name: "Rina Sari", email: "rina@example.com" },
    navigation: [
      { id: "stations", label: "Stations", icon: <RadioTower size={18} /> },
      { id: "settings", label: "Settings", icon: <Settings size={18} />, active: true },
    ],
  }}
  settingsProps={{
    initialData: { name: "Rina Sari", email: "rina@example.com" },
    onSave: (data) => console.log(data),
  }}
/>`,
    render: () => (
      <div
        style={{
          height: "560px",
          overflow: "auto",
          border: "1px solid var(--ui-border)",
          borderRadius: "var(--ui-radius)",
        }}
      >
        <SettingsPageTemplate
          shellProps={{
            brand: "Awan",
            user: { name: "Rina Sari", email: "rina@example.com" },
            navigation: [
              {
                id: "stations",
                label: "Stations",
                icon: <RadioTower size={18} />,
              },
              {
                id: "settings",
                label: "Settings",
                icon: <Settings size={18} />,
                active: true,
              },
            ],
          }}
          settingsProps={{
            initialData: { name: "Rina Sari", email: "rina@example.com" },
          }}
        />
      </div>
    ),
  },
];
