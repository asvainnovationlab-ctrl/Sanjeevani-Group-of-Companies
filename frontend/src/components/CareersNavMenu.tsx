"use client";

import type { MouseEvent } from "react";
import { useRef, useState } from "react";
import Link from "next/link";
import { businessGroups, type Business } from "@/data/businesses";

// Full page loads on purpose: the Careers page only reads ?company on mount,
// so a client-side navigation from /careers to itself wouldn't re-filter it.
function navigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
  event.preventDefault();
  window.location.assign(href);
}

export default function CareersNavMenu({
  businesses,
  isCurrent = false,
}: {
  businesses: Business[];
  isCurrent?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMainLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
      setIsOpen(false);
    }
  };

  const handleItemClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    navigate(event, href);
  };

  return (
    <div
      className={`reference-nav-item careers-nav-item${isOpen ? " is-open" : ""}`}
      ref={containerRef}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link
        className={isCurrent ? "is-current" : ""}
        href="/careers"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={handleMainLinkClick}
      >
        Careers <span className="reference-nav-chevron" aria-hidden="true">⌄</span>
      </Link>
      <div className="nav-simple-dropdown">
        {businessGroups.map((category) => {
          const companies = businesses.filter(category.matches);
          return (
            <div className="nav-sub-item" key={category.value}>
              <Link
                className={companies.length ? "has-sub" : ""}
                href="/careers"
                aria-haspopup={companies.length ? "true" : undefined}
                onClick={(event) => handleItemClick(event, "/careers")}
              >
                {category.label}
              </Link>
              {companies.length > 0 && (
                <div className="nav-subflyout" aria-label={`${category.label} companies`}>
                  <span className="nav-subflyout-title">{category.label}</span>
                  {companies.map((business) => {
                    const href = `/careers?company=${encodeURIComponent(business.name)}`;
                    return (
                      <Link href={href} key={business._id} onClick={(event) => handleItemClick(event, href)}>
                        {business.name}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
