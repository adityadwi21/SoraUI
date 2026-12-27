export const RECIPE_KEYS = [
  "auth_flow",
  "dashboard",
  "saas_landing",
  "settings_tabs",
] as const;
export type RecipeKey = (typeof RECIPE_KEYS)[number];

export function handleComposeRecipe(params: {
  recipe: RecipeKey;
  theme?: string | undefined;
  mode?: "light" | "dark" | undefined;
}) {
  const { recipe, theme = "sky", mode = "light" } = params;

  switch (recipe) {
    case "auth_flow":
      return {
        recipeVersion: "1.0",
        pattern: "auth_flow",
        theme,
        mode,
        requiredComponents: [
          "card",
          "input",
          "label",
          "button",
          "separator",
          "badge",
        ],
        requiredBlocks: ["login-form"],
        generatedCode: `'use client';

import React from 'react';
import { ThemeProvider, LoginForm } from '@soraui/react';
import '@soraui/react/styles';
import '@soraui/core/theme/presets/${theme}.css';

export default function AuthPage() {
  const handleLogin = async (data: { email: string; password: string; rememberMe: boolean }) => {
    // Call your authentication API here.
    console.log('Login submitted:', data.email);
  };

  return (
    <ThemeProvider defaultTheme="${theme}" defaultMode="${mode}">
      <main style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
        <LoginForm
          onSubmit={handleLogin}
          forgotPasswordHref="/forgot-password"
          registerHref="/register"
        />
      </main>
    </ThemeProvider>
  );
}
`,
      };

    case "dashboard":
      return {
        recipeVersion: "1.0",
        pattern: "dashboard",
        theme,
        mode,
        requiredComponents: [
          "button",
          "avatar",
          "dropdown",
          "card",
          "statistic",
          "input",
          "data-table",
          "pagination",
        ],
        requiredBlocks: ["dashboard-shell", "metric-grid", "data-table-block"],
        generatedCode: `'use client';

import React from 'react';
import {
  ThemeProvider,
  DashboardShell,
  MetricGrid,
  DataTableBlock,
  type MetricItem,
} from '@soraui/react';
import '@soraui/react/styles';
import '@soraui/core/theme/presets/${theme}.css';

export default function DashboardPage() {
  // Replace these examples with your own data.
  const metrics: MetricItem[] = [
    { label: 'Orders', value: 128, trend: { value: '12%', direction: 'up' }, comparison: 'vs last week' },
    { label: 'Returns', value: 6, trend: { value: '3%', direction: 'down' }, comparison: 'vs last week' },
  ];
  const orders = [
    { id: '1042', customer: 'Rina Sari', status: 'Paid' },
    { id: '1043', customer: 'Bayu Pratama', status: 'Waiting for payment' },
  ];

  return (
    <ThemeProvider defaultTheme="${theme}" defaultMode="${mode}">
      <DashboardShell
        brand="Shop"
        navigation={[
          { id: 'orders', label: 'Orders', active: true },
          { id: 'settings', label: 'Settings' },
        ]}
        user={{ name: 'Rina Sari', email: 'rina@example.com' }}
        onLogout={() => console.log('User logged out')}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <MetricGrid items={metrics} columns={2} />
          <DataTableBlock
            title="Orders"
            columns={[
              { accessorKey: 'id', header: 'Number' },
              { accessorKey: 'customer', header: 'Customer' },
              { accessorKey: 'status', header: 'Status' },
            ]}
            data={orders}
          />
        </div>
      </DashboardShell>
    </ThemeProvider>
  );
}
`,
      };

    case "saas_landing":
      return {
        recipeVersion: "1.0",
        pattern: "saas_landing",
        theme,
        mode,
        requiredComponents: [
          "button",
          "badge",
          "card",
          "switch",
          "accordion",
          "input",
          "separator",
        ],
        requiredBlocks: [
          "hero-section",
          "feature-grid",
          "pricing-table",
          "faq-section",
          "footer-section",
        ],
        generatedCode: `'use client';

import React from 'react';
import {
  ThemeProvider,
  HeroSection,
  FeatureGrid,
  PricingTable,
  FAQSection,
  FooterSection,
} from '@soraui/react';
import '@soraui/react/styles';
import '@soraui/core/theme/presets/${theme}.css';

export default function LandingPage() {
  return (
    <ThemeProvider defaultTheme="${theme}" defaultMode="${mode}">
      {/* Replace the texts and prices with your own. */}
      <HeroSection
        title="Say what your product does"
        description="Add one sentence on who it is for and what changes for them."
        primaryCta={{ label: 'Create an account', href: '/register' }}
        secondaryCta={{ label: 'See the prices', href: '#pricing' }}
      />
      <FeatureGrid
        title="What it does"
        features={[
          { id: 'first', title: 'First feature', description: 'What it lets people do.' },
          { id: 'second', title: 'Second feature', description: 'What it lets people do.' },
          { id: 'third', title: 'Third feature', description: 'What it lets people do.' },
        ]}
      />
      <PricingTable
        plans={[
          { id: 'free', name: 'Free', price: '$0', features: ['1 project'] },
          { id: 'team', name: 'Team', price: '$12', period: 'month', features: ['Unlimited projects'] },
        ]}
        onSelectPlan={(plan) => console.log('Selected plan:', plan.id)}
      />
      <FAQSection
        items={[
          { id: 'cancel', question: 'Can I cancel at any time?', answer: 'Describe your own terms here.' },
        ]}
      />
      <FooterSection
        brand="Your brand"
        copyright="© Your brand"
        columns={[
          { title: 'Product', links: [{ label: 'Prices', href: '#pricing' }] },
        ]}
      />
    </ThemeProvider>
  );
}
`,
      };

    case "settings_tabs":
      return {
        recipeVersion: "1.0",
        pattern: "settings_tabs",
        theme,
        mode,
        requiredComponents: [
          "button",
          "avatar",
          "dropdown",
          "card",
          "tabs",
          "input",
          "label",
          "switch",
        ],
        requiredBlocks: ["dashboard-shell", "settings-form"],
        generatedCode: `'use client';

import React from 'react';
import {
  ThemeProvider,
  DashboardShell,
  SettingsForm,
} from '@soraui/react';
import '@soraui/react/styles';
import '@soraui/core/theme/presets/${theme}.css';

export default function SettingsPage() {
  return (
    <ThemeProvider defaultTheme="${theme}" defaultMode="${mode}">
      <DashboardShell
        brand="Shop"
        navigation={[
          { id: 'orders', label: 'Orders' },
          { id: 'settings', label: 'Settings', active: true },
        ]}
        user={{ name: 'Rina Sari', email: 'rina@example.com' }}
      >
        <SettingsForm
          initialData={{ name: 'Rina Sari', email: 'rina@example.com' }}
          onSave={(data) => console.log('Saved settings:', data)}
        />
      </DashboardShell>
    </ThemeProvider>
  );
}
`,
      };

    default:
      throw new Error(
        `Unknown recipe pattern "${recipe}". Available: auth_flow, dashboard, saas_landing, settings_tabs`,
      );
  }
}
