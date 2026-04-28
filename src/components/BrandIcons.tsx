"use client";

import Image from "next/image";

export type BrandName =
  | "airtable"
  | "database"
  | "email"
  | "erp"
  | "gmail"
  | "hubspot"
  | "jira"
  | "microsoft-teams"
  | "notion"
  | "odin"
  | "salesforce"
  | "sheets"
  | "shopify"
  | "slack"
  | "stripe"
  | "whatsapp"
  | "zapier"
  | "zoom";

type BrandIconProps = {
  name: BrandName;
  className?: string;
};

type BrandLogoFrameProps = BrandIconProps & {
  label?: string;
  size?: number;
  showLabel?: boolean;
  variant?: "light" | "solid";
};

type OdinCoreTileProps = {
  size?: number;
  className?: string;
  logoClassName?: string;
};

const commonStroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeWidth: 2,
};

export const brandMeta: Record<BrandName, { label: string; color: string; tint: string }> = {
  airtable: { label: "Airtable", color: "#18BFFF", tint: "rgba(24,191,255,0.12)" },
  database: { label: "Database", color: "#31506F", tint: "rgba(49,80,111,0.10)" },
  email: { label: "Email", color: "#7F30D9", tint: "rgba(127,48,217,0.10)" },
  erp: { label: "ERP", color: "#5B6B7A", tint: "rgba(91,107,122,0.10)" },
  gmail: { label: "Gmail", color: "#EA4335", tint: "rgba(234,67,53,0.10)" },
  hubspot: { label: "HubSpot", color: "#FF7A59", tint: "rgba(255,122,89,0.12)" },
  jira: { label: "Jira", color: "#0052CC", tint: "rgba(0,82,204,0.10)" },
  "microsoft-teams": { label: "Teams", color: "#6264A7", tint: "rgba(98,100,167,0.11)" },
  notion: { label: "Notion", color: "#111111", tint: "rgba(17,17,17,0.07)" },
  odin: { label: "ODIN", color: "#7F30D9", tint: "rgba(127,48,217,0.10)" },
  salesforce: { label: "Salesforce", color: "#00A1E0", tint: "rgba(0,161,224,0.12)" },
  sheets: { label: "Sheets", color: "#0F9D58", tint: "rgba(15,157,88,0.10)" },
  shopify: { label: "Shopify", color: "#7AB55C", tint: "rgba(122,181,92,0.12)" },
  slack: { label: "Slack", color: "#4A154B", tint: "rgba(74,21,75,0.10)" },
  stripe: { label: "Stripe", color: "#635BFF", tint: "rgba(99,91,255,0.10)" },
  whatsapp: { label: "WhatsApp", color: "#25D366", tint: "rgba(37,211,102,0.11)" },
  zapier: { label: "Zapier", color: "#FF4A00", tint: "rgba(255,74,0,0.11)" },
  zoom: { label: "Zoom", color: "#2D8CFF", tint: "rgba(45,140,255,0.11)" },
};

export function OdinSymbol({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <Image
      src="/odin-symbol.svg"
      alt="ODIN symbol"
      width={28}
      height={28}
      className={className}
    />
  );
}

export function OdinCoreTile({
  size = 64,
  className = "",
  logoClassName,
}: OdinCoreTileProps) {
  return (
    <div className={`group/odin-core relative inline-flex ${className}`}>
      <div
        className="absolute inset-0 rounded-[22px] bg-[rgba(127,48,217,0.16)] opacity-70 blur-2xl transition-opacity duration-300 group-hover/odin-core:opacity-100"
        aria-hidden
      />
      <div
        className="relative z-10 flex items-center justify-center rounded-[22px] border border-[#E5E7EB] bg-white transition-all duration-300 group-hover/odin-core:-translate-y-0.5 group-hover/odin-core:scale-[1.02]"
        style={{
          width: size,
          height: size,
          boxShadow:
            "0 12px 30px rgba(15,23,42,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
        }}
      >
        <OdinSymbol className={logoClassName ?? "h-[48%] w-[48%]"} />
      </div>
    </div>
  );
}

export function BrandIcon({ name, className = "h-5 w-5" }: BrandIconProps) {
  const color = brandMeta[name].color;

  if (name === "odin") return <OdinSymbol className={className} />;

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden style={{ color }}>
      {name === "slack" && (
        <>
          <rect x="10" y="2.8" width="4" height="8.4" rx="2" fill="#36C5F0" />
          <rect x="10" y="13" width="4" height="8.2" rx="2" fill="#2EB67D" />
          <rect x="2.8" y="10" width="8.4" height="4" rx="2" fill="#E01E5A" />
          <rect x="13" y="10" width="8.2" height="4" rx="2" fill="#ECB22E" />
          <path d="M8.6 8.6H6.7a2 2 0 1 1 2-2v1.9Z" fill="#36C5F0" />
          <path d="M15.4 8.6V6.7a2 2 0 1 1 2 2h-2Z" fill="#ECB22E" />
          <path d="M15.4 15.4h1.9a2 2 0 1 1-2 2v-1.9Z" fill="#2EB67D" />
          <path d="M8.6 15.4v1.9a2 2 0 1 1-2-2h2Z" fill="#E01E5A" />
        </>
      )}
      {name === "gmail" && (
        <>
          <path d="M4 7.2v10.1c0 .8.6 1.4 1.4 1.4h13.2c.8 0 1.4-.6 1.4-1.4V7.2l-8 6.1-8-6.1Z" fill="#F8FAFC" stroke="#D9E0EA" strokeWidth="1.2" />
          <path d="M4 7.2 12 13.3l8-6.1" fill="none" stroke="#EA4335" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 7.2v10.1" stroke="#34A853" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M20 7.2v10.1" stroke="#4285F4" strokeWidth="2.3" strokeLinecap="round" />
        </>
      )}
      {name === "sheets" && (
        <>
          <path d="M7 3.5h7.4L19 8.1v12.4H7V3.5Z" fill="#0F9D58" />
          <path d="M14.4 3.5v4.6H19" fill="#34A853" />
          <path d="M9.3 10.3h7.2M9.3 13h7.2M9.3 15.7h7.2M11.7 9.2v7.6M14.1 9.2v7.6" stroke="white" strokeWidth="1.1" opacity=".95" />
        </>
      )}
      {name === "salesforce" && (
        <>
          <path d="M8.1 17.5a4.1 4.1 0 0 1-.6-8.2A5.2 5.2 0 0 1 17 8.1a4.7 4.7 0 1 1 .8 9.4H8.1Z" fill="#00A1E0" />
          <path d="M8.3 13.2c.7.6 1.8.8 2.7.2.8-.5.8-1.7-.1-2.1l-1.3-.5c-.8-.3-.7-1.3.1-1.6.7-.3 1.5-.1 2 .3M13.2 14V9.8h1.6c1.8 0 1.8 2.5 0 2.5h-1.6" stroke="white" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}
      {name === "hubspot" && (
        <>
          <circle cx="8" cy="14" r="3.2" fill="#FF7A59" />
          <circle cx="17.3" cy="7" r="2.3" fill="#FF7A59" />
          <circle cx="17.3" cy="17.2" r="2.3" fill="#FF7A59" />
          <path d="M10.7 12.5 15.4 8.6M11 15.3l4.3 1.2M17.3 9.3v5.6" stroke="#FF7A59" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {name === "zapier" && (
        <>
          <circle cx="12" cy="12" r="2" fill="#FF4A00" />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i * Math.PI) / 4;
            const x1 = 12 + Math.cos(angle) * 3.7;
            const y1 = 12 + Math.sin(angle) * 3.7;
            const x2 = 12 + Math.cos(angle) * 8;
            const y2 = 12 + Math.sin(angle) * 8;
            return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke="#FF4A00" strokeWidth="2.2" strokeLinecap="round" />;
          })}
        </>
      )}
      {name === "whatsapp" && (
        <>
          <path d="M5.1 19.1 6 15.8A7.4 7.4 0 1 1 8.9 18l-3.8 1.1Z" fill="#25D366" />
          <path d="M9.2 8.2c-.2-.5-.4-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.4-1 1-1 2.4s1 2.7 1.2 2.9c.2.2 2 3.2 5 4.3 2.5.9 3 .7 3.5.6.5-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.4l-1.9-.9c-.3-.1-.5-.1-.7.2l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2Z" fill="white" />
        </>
      )}
      {name === "shopify" && (
        <>
          <path d="M7.6 8.5 9.7 6c.8-1 1.6-1.5 2.7-1.3 1.1.2 1.8 1 2.2 2.4l.2.9 2.9.6-1.4 11.8H6.2L4.8 8.9l2.8-.4Z" fill="#95BF47" />
          <path d="M9.7 8.2c.4-2 1.3-3.3 2.5-3.1 1 .1 1.5 1.1 1.7 2.6" fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M13.9 12.2c-.6-.4-2-.8-2.8-.2-.8.6-.2 1.5.6 1.8 1 .4 1.8 1 1.4 1.9-.4.8-1.8.9-2.9.3" stroke="white" strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}
      {name === "jira" && (
        <>
          <path d="M12 3.3 20.7 12 12 20.7 3.3 12 12 3.3Z" fill="#0052CC" />
          <path d="M12 7.2 16.8 12 12 16.8 7.2 12 12 7.2Z" fill="#2684FF" />
          <path d="M12 10.4 13.6 12 12 13.6 10.4 12 12 10.4Z" fill="white" />
        </>
      )}
      {name === "notion" && (
        <>
          <rect x="4.2" y="4.2" width="15.6" height="15.6" rx="2.4" fill="white" stroke="#111" strokeWidth="1.5" />
          <path d="M8 8.3h2.7l4.2 6.4V8.3h1.5v7.5h-2.5l-4.4-6.6v6.6H8V8.3Z" fill="#111" />
        </>
      )}
      {name === "stripe" && (
        <>
          <rect x="3.4" y="5" width="17.2" height="14" rx="4" fill="#635BFF" />
          <path d="M14.8 9.5c-.8-.5-2-.8-3.2-.6-1.4.2-2.2.9-2.2 1.9 0 2.5 5.1 1.3 5.1 3.3 0 .8-.8 1.2-1.9 1.2-1.1 0-2.2-.3-3.1-.9v1.7c.8.5 1.9.7 3 .7 1.7 0 3.5-.7 3.5-2.8 0-2.6-5.1-1.4-5.1-3.2 0-.5.5-.9 1.5-.9.9 0 1.8.2 2.5.7V9.5Z" fill="white" />
        </>
      )}
      {name === "microsoft-teams" && (
        <>
          <rect x="8.6" y="7" width="11" height="10" rx="2.2" fill="#6264A7" />
          <circle cx="16" cy="5.7" r="2.2" fill="#7B83EB" />
          <circle cx="20" cy="7.5" r="1.8" fill="#5059C9" />
          <rect x="3.5" y="8.6" width="8.8" height="8.8" rx="1.5" fill="#464EB8" />
          <path d="M6 11h3.8M7.9 11v4" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
      {name === "airtable" && (
        <>
          <path d="M12 4.2 4 7.7l8 3.4 8-3.4-8-3.5Z" fill="#FCB400" />
          <path d="M4 9.5v7.1l7 3V12.5L4 9.5Z" fill="#18BFFF" />
          <path d="M20 9.5v7.1l-7 3v-7.1l7-3Z" fill="#F82B60" />
        </>
      )}
      {name === "zoom" && (
        <>
          <rect x="3.5" y="6" width="17" height="12" rx="4" fill="#2D8CFF" />
          <path d="M7.5 10.2h6.3v3.6H7.5zM14.5 11.3l3.2-1.8v5l-3.2-1.8z" fill="white" />
        </>
      )}
      {name === "database" && (
        <>
          <ellipse cx="12" cy="6.2" rx="6.5" ry="3" fill={color} opacity=".18" />
          <path d="M5.5 6.2v11.6c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3V6.2" {...commonStroke} />
          <path d="M18.5 6.2c0 1.7-2.9 3-6.5 3s-6.5-1.3-6.5-3 2.9-3 6.5-3 6.5 1.3 6.5 3ZM5.5 12c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3" {...commonStroke} />
        </>
      )}
      {name === "erp" && (
        <>
          <rect x="4" y="5" width="16" height="14" rx="3" fill={color} opacity=".12" />
          <path d="M8 9h3v3H8zM13 9h3v3h-3zM8 14h3v3H8zM13 14h3v3h-3z" fill={color} />
        </>
      )}
      {name === "email" && (
        <>
          <rect x="4" y="6.5" width="16" height="11" rx="2.4" fill={color} opacity=".12" />
          <path d="M5 8 12 13l7-5M6 17h12a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2Z" {...commonStroke} />
        </>
      )}
    </svg>
  );
}

export function BrandLogoFrame({
  name,
  label,
  size = 40,
  showLabel = false,
  variant = "light",
}: BrandLogoFrameProps) {
  const meta = brandMeta[name];
  const isSolid = variant === "solid";
  return (
    <div
      className="group/logo flex items-center justify-center gap-2 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03]"
      style={{
        width: showLabel ? "auto" : size,
        height: size,
        paddingInline: showLabel ? 12 : 0,
        background: isSolid ? meta.color : "rgba(255,255,255,0.88)",
        boxShadow: isSolid
          ? `0 12px 28px -14px ${meta.color}99, inset 0 0 0 1px rgba(255,255,255,0.22)`
          : `0 10px 28px -22px ${meta.color}88, inset 0 0 0 1px rgba(127,48,217,0.08)`,
      }}
      title={label ?? meta.label}
      aria-label={label ?? meta.label}
    >
      <BrandIcon name={name} className={name === "odin" ? "h-[58%] w-[58%]" : "h-[55%] w-[55%]"} />
      {showLabel && (
        <span className="text-[11px] font-semibold tracking-[-0.01em] text-[#171A1F]">
          {label ?? meta.label}
        </span>
      )}
    </div>
  );
}
