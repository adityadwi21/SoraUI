import { type ReactNode } from "react";
import { Button } from "../../components/button/button";
import { Badge } from "../../components/badge/badge";

export interface HeroSectionProps {
  badge?: {
    text: string;
    href?: string;
  };
  title: ReactNode;
  description: ReactNode;
  primaryCta?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  secondaryCta?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  preview?: ReactNode;
  className?: string;
}

export function HeroSection({
  badge,
  title,
  description,
  primaryCta = { label: "Get Started" },
  secondaryCta = { label: "Documentation" },
  preview,
  className,
}: HeroSectionProps) {
  return (
    <section
      className={className}
      style={{
        padding: "5rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "800px" }}>
        {badge && (
          <div style={{ marginBottom: "1.5rem" }}>
            <Badge
              variant="secondary"
              asChild={!!badge.href}
              style={{
                padding: "0.375rem 0.875rem",
                fontSize: "var(--sora-text-sm, 0.875rem)",
              }}
            >
              {badge.href ? <a href={badge.href}>{badge.text}</a> : badge.text}
            </Badge>
          </div>
        )}

        <h1
          style={{
            fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
            fontWeight: 600,
            lineHeight: 1.15,
            letterSpacing: "-0.03em",
            color: "var(--ui-foreground, #0c1a2b)",
            margin: "0 0 1.25rem 0",
          }}
        >
          {title}
        </h1>

        <p
          style={{
            fontSize: "clamp(1.125rem, 2vw, 1.25rem)",
            lineHeight: 1.6,
            color: "var(--ui-muted-foreground, #71717a)",
            margin: "0 auto 2rem auto",
            maxWidth: "650px",
          }}
        >
          {description}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          {primaryCta &&
            (primaryCta.href ? (
              <a
                href={primaryCta.href}
                className="sora-button sora-button--primary sora-button--lg"
                style={{ textDecoration: "none" }}
                onClick={primaryCta.onClick}
              >
                {primaryCta.label}
              </a>
            ) : (
              <Button variant="primary" size="lg" onClick={primaryCta.onClick}>
                {primaryCta.label}
              </Button>
            ))}

          {secondaryCta &&
            (secondaryCta.href ? (
              <a
                href={secondaryCta.href}
                className="sora-button sora-button--outline sora-button--lg"
                style={{ textDecoration: "none" }}
                onClick={secondaryCta.onClick}
              >
                {secondaryCta.label}
              </a>
            ) : (
              <Button
                variant="outline"
                size="lg"
                onClick={secondaryCta.onClick}
              >
                {secondaryCta.label}
              </Button>
            ))}
        </div>
      </div>

      {preview && (
        <div
          style={{
            marginTop: "3.5rem",
            width: "100%",
            maxWidth: "1000px",
            borderRadius: "var(--ui-radius, 0.75rem)",
            border: "1px solid var(--ui-border, #e4e4e7)",
            backgroundColor: "var(--ui-card, #ffffff)",
            boxShadow: "0 8px 24px -12px rgba(0, 0, 0, 0.2)",
            overflow: "hidden",
          }}
        >
          {preview}
        </div>
      )}
    </section>
  );
}
