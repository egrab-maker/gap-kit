import React from "react";

export interface FooterBlock {
  title: string;
  content: React.ReactNode;
}

export interface FooterNavColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export interface GlobalFooterProps {
  /** Top promotional blocks (email signup, credit card, app) */
  blocks?: FooterBlock[];
  /** Navigation columns (Customer Support, Rewards, About, Find Us) */
  navColumns?: FooterNavColumn[];
  /** Social media icons shown below the last nav column */
  socialLinks?: SocialLink[];
  /** Legal text lines rendered at the bottom */
  legalLines?: (string | React.ReactNode)[];
  className?: string;
}

function TikTokIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#000" />
      <path d="M21.5 13.5V10.3c-.8-.3-1.4-.9-1.7-1.7-.1-.3-.2-.6-.2-1h-2.8v10.6c0 1.3-1 2.3-2.3 2.3s-2.3-1-2.3-2.3 1-2.3 2.3-2.3c.3 0 .5 0 .7.1v-2.8c-.2 0-.5-.1-.7-.1-2.8 0-5.1 2.3-5.1 5.1s2.3 5.1 5.1 5.1 5.1-2.3 5.1-5.1V14c1 .7 2.1 1.1 3.4 1.1v-2.8c-.6 0-1.1-.3-1.5-.8Z" fill="#fff" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#000" />
      <rect x="8" y="8" width="16" height="16" rx="4" stroke="#fff" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="4" stroke="#fff" strokeWidth="1.5" />
      <circle cx="21" cy="11" r="1" fill="#fff" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#000" />
      <path d="M24.5 12.4c-.2-.8-.8-1.4-1.6-1.6C21.4 10.5 16 10.5 16 10.5s-5.4 0-6.9.3c-.8.2-1.4.8-1.6 1.6-.3 1.5-.3 4.6-.3 4.6s0 3.1.3 4.6c.2.8.8 1.4 1.6 1.6 1.5.3 6.9.3 6.9.3s5.4 0 6.9-.3c.8-.2 1.4-.8 1.6-1.6.3-1.5.3-4.6.3-4.6s0-3.1-.3-4.6Z" fill="#fff" />
      <path d="M14 19.5V13l5 3.25L14 19.5Z" fill="#000" />
    </svg>
  );
}

function SpotifyIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="#000" />
      <circle cx="16" cy="16" r="8" stroke="#fff" strokeWidth="1.5" />
      <path d="M12 18c2.5-1 5.5-1 8 .5M11.5 15.5c3-1.2 7-1.2 10 .5M11 13c3.5-1.4 8.5-1.4 12 .5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const defaultBlocks: FooterBlock[] = [
  {
    title: "Sign Up for Email",
    content: (
      <>
        <div className="gap-footer-email-row">
          <input
            type="email"
            className="gap-footer-email-input"
            placeholder="Enter your email address"
            aria-label="Email address"
          />
          <button type="button" className="gap-footer-email-btn">
            Join
          </button>
        </div>
        <p className="gap-footer-block-copy">
          Get access to exclusive offers, new arrivals, and other perks.
        </p>
        <a href="#" className="gap-footer-block-link">
          Privacy policy
        </a>
      </>
    ),
  },
  {
    title: "Gap Good Rewards Credit Card",
    content: (
      <>
        <p className="gap-footer-block-copy">
          Save 20% on your first purchase with your new card at Gap. Earn 5
          points per every $1 spent and redeem across our brands.
        </p>
        <div className="gap-footer-block-links">
          <a href="#" className="gap-footer-block-link">
            Apply now
          </a>
          <a href="#" className="gap-footer-block-link">
            Learn more
          </a>
        </div>
      </>
    ),
  },
  {
    title: "Get the Gap app",
    content: (
      <>
        <p className="gap-footer-block-copy">
          Scan the QR code below to download our app and get exclusive access,
          special offers, and more perks.
        </p>
        <a href="#" className="gap-footer-block-link">
          Learn More
        </a>
      </>
    ),
  },
];

const defaultNavColumns: FooterNavColumn[] = [
  {
    title: "Customer Support",
    links: [
      { label: "Customer service", href: "#" },
      { label: "Shipping", href: "#" },
      { label: "Returns & exchanges", href: "#" },
      { label: "Track your order", href: "#" },
      { label: "Gift cards", href: "#" },
      { label: "Size & fit guides", href: "#" },
      { label: "Buy online, pick up in store", href: "#" },
      { label: "GapCash", href: "#" },
    ],
  },
  {
    title: "Gap Good Rewards",
    links: [
      { label: "Pay credit card", href: "#" },
      { label: "Points & rewards", href: "#" },
      { label: "Explore benefits", href: "#" },
      { label: "Activate credit card", href: "#" },
      { label: "Join our rewards program - it's free!", href: "#" },
      { label: "or Apply for a credit card", href: "#" },
    ],
  },
  {
    title: "About Us",
    links: [
      { label: "Careers", href: "#" },
      { label: "Our values", href: "#" },
      { label: "Accessibility", href: "#" },
    ],
  },
  {
    title: "Find Us",
    links: [
      { label: "Contact us", href: "#" },
      { label: "Store locator", href: "#" },
      { label: "Get the Gap App", href: "#" },
      { label: "Sign up for texts", href: "#" },
    ],
  },
];

const defaultSocialLinks: SocialLink[] = [
  { label: "TikTok", href: "#", icon: <TikTokIcon /> },
  { label: "Instagram", href: "#", icon: <InstagramIcon /> },
  { label: "YouTube", href: "#", icon: <YouTubeIcon /> },
  { label: "Spotify", href: "#", icon: <SpotifyIcon /> },
];

const defaultLegalLines: string[] = [
  "© 2025 The Gap, Inc. | Privacy Policy | Your Privacy Choices | Your California Privacy Rights | Terms of Use | Sustainability | About Gap Inc.",
  "Americans with Disabilities Act | California Transparency in Supply Chains Act | Gap Inc. Policies",
];

export function GlobalFooter({
  blocks = defaultBlocks,
  navColumns = defaultNavColumns,
  socialLinks = defaultSocialLinks,
  legalLines = defaultLegalLines,
  className,
}: GlobalFooterProps) {
  const classes = ["gap-global-footer", className].filter(Boolean).join(" ");

  return (
    <footer className={classes}>
      {blocks.length > 0 && (
        <div className="gap-footer-blocks">
          {blocks.map((block, i) => (
            <div key={i} className="gap-footer-block">
              <h3 className="gap-footer-block-title">{block.title}</h3>
              <div className="gap-footer-block-body">{block.content}</div>
            </div>
          ))}
        </div>
      )}

      <hr className="gap-divider gap-divider--subtle" />

      <div className="gap-footer-nav">
        {navColumns.map((col, i) => {
          const isLast = i === navColumns.length - 1;
          return (
            <div key={i} className="gap-footer-nav-col">
              <h4 className="gap-footer-nav-header">{col.title}</h4>
              <ul className="gap-footer-nav-links">
                {col.links.map((link, j) => (
                  <li key={j}>
                    <a href={link.href} className="gap-footer-nav-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              {isLast && socialLinks.length > 0 && (
                <div className="gap-footer-social">
                  {socialLinks.map((s, k) => (
                    <a
                      key={k}
                      href={s.href}
                      aria-label={s.label}
                      className="gap-footer-social-link"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {legalLines.length > 0 && (
        <div className="gap-footer-legal">
          {legalLines.map((line, i) => (
            <p key={i} className="gap-footer-legal-line">
              {line}
            </p>
          ))}
        </div>
      )}
    </footer>
  );
}
