import type { ReactNode } from "react";

import {
  HomeRegular,
  MailRegular,
  PeopleRegular,
  CheckmarkCircleRegular,
  DocumentTextRegular,
  BookRegular,
  CalendarRegular,
  ClipboardTaskRegular,
  ChatRegular,
  SignatureRegular,
  DocumentRegular,
  ClockRegular,
  BuildingRegular,
  BranchForkRegular,
  MegaphoneRegular,
  PeopleTeamRegular,
  DocumentBulletListRegular,
  DocumentCopyRegular,
  BotRegular,
  PersonRegular,
} from "@fluentui/react-icons";

// ================= TYPES =================

interface SidebarProps {
  activeItem: string;
  onNavigate: (item: string) => void;
  role: string;
  mode?: "general" | "tax-account" | "tax-account-client";
}

interface NavigationItem {
  label: string;
  icon: ReactNode;
  adminOnly?: boolean;
}

interface NavigationSection {
  section: string;
  items: NavigationItem[];
}

// ================= GENERAL NAVIGATION =================

const generalNavigation: NavigationSection[] = [
  {
    section: "",
    items: [
      { label: "Dashboard", icon: <HomeRegular /> },
      { label: "Emails", icon: <MailRegular /> },
    ],
  },
  {
    section: "Operations",
    items: [
      { label: "Clients", icon: <PeopleRegular />, adminOnly: true },
      { label: "Tasks", icon: <CheckmarkCircleRegular />, adminOnly: true },
      { label: "E-signatures", icon: <SignatureRegular />, adminOnly: true },
      { label: "Deadlines", icon: <CalendarRegular />, adminOnly: true },
    ],
  },
  {
    section: "Sales",
    items: [
      { label: "Leads", icon: <PersonRegular />, adminOnly: true },
      {
        label: "Quotes & Proposals",
        icon: <DocumentTextRegular />,
        adminOnly: true,
      },
      { label: "Letters", icon: <MailRegular />, adminOnly: true },
      { label: "Chats", icon: <ChatRegular />, adminOnly: true },
    ],
  },
  {
    section: "Premium",
    items: [
      { label: "Timesheet", icon: <ClockRegular />, adminOnly: true },
      { label: "Documents", icon: <DocumentRegular />, adminOnly: true },
      { label: "Taxbot", icon: <BotRegular />, adminOnly: true },
      {
        label: "Decision trees",
        icon: <BranchForkRegular />,
        adminOnly: true,
      },
      {
        label: "Bulk Operations",
        icon: <DocumentCopyRegular />,
        adminOnly: true,
      },
    ],
  },
  {
    section: "Marketing",
    items: [
      {
        label: "Letter campaign",
        icon: <MegaphoneRegular />,
        adminOnly: true,
      },
    ],
  },
  {
    section: "Reports",
    items: [
      {
        label: "Manual timesheet",
        icon: <ClipboardTaskRegular />,
        adminOnly: true,
      },
      { label: "Teams", icon: <PeopleTeamRegular />, adminOnly: true },
      {
        label: "Reports",
        icon: <DocumentBulletListRegular />,
        adminOnly: true,
      },
      { label: "Resources", icon: <BookRegular />, adminOnly: true },
    ],
  },
];

// ================= TAX & ACCOUNT NAVIGATION =================

const taxAccountNavigation: NavigationSection[] = [
  {
    section: "",
    items: [
      { label: "Dashboard", icon: <HomeRegular /> },
      { label: "Clients", icon: <PeopleRegular />, adminOnly: true },
    ],
  },
  {
    section: "General Settings",
    items: [
      {
        label: "Report Format",
        icon: <DocumentTextRegular />,
        adminOnly: true,
      },
      {
        label: "Accountants",
        icon: <PeopleTeamRegular />,
        adminOnly: true,
      },
      { label: "Limited", icon: <BuildingRegular />, adminOnly: true },
      { label: "LLP", icon: <BranchForkRegular />, adminOnly: true },
      { label: "Partnership", icon: <PeopleRegular />, adminOnly: true },
      { label: "Individual", icon: <PersonRegular />, adminOnly: true },
      { label: "Trust", icon: <BookRegular />, adminOnly: true },
      {
        label: "Charitable Company",
        icon: <BuildingRegular />,
        adminOnly: true,
      },
      {
        label: "Email Templates",
        icon: <MailRegular />,
        adminOnly: true,
      },
      {
        label: "Bank Rules",
        icon: <ClipboardTaskRegular />,
        adminOnly: true,
      },
    ],
  },
  {
    section: "SA Reports",
    items: [
      {
        label: "Data Request",
        icon: <DocumentBulletListRegular />,
        adminOnly: true,
      },
      {
        label: "Tax Return Submission",
        icon: <DocumentCopyRegular />,
        adminOnly: true,
      },
    ],
  },
];

// ================= TAX ACCOUNT CLIENT NAVIGATION =================

const taxAccountClientNavigation: NavigationSection[] = [
  {
    section: "",
    items: [
      { label: "Dashboard", icon: <HomeRegular /> },
      { label: "Clients", icon: <PeopleRegular />, adminOnly: true },
    ],
  },
  {
    section: "Accounts",
    items: [
      {
        label: "Trial Balances",
        icon: <DocumentBulletListRegular />,
        adminOnly: true,
      },
      {
        label: "Annual Accounts",
        icon: <DocumentTextRegular />,
        adminOnly: true,
      },
      { label: "AccaBot", icon: <BotRegular />, adminOnly: true },
    ],
  },
  {
    section: "Tax",
    items: [
      {
        label: "Tax Returns",
        icon: <DocumentRegular />,
        adminOnly: true,
      },
      {
        label: "MTD Tax Returns",
        icon: <DocumentCopyRegular />,
        adminOnly: true,
      },
      {
        label: "R40",
        icon: <ClipboardTaskRegular />,
        adminOnly: true,
      },
    ],
  },
];

// ================= SIDEBAR COMPONENT =================

const Sidebar = ({
  activeItem,
  onNavigate,
  role,
  mode = "general",
}: SidebarProps) => {

  // Allow Admin and Client roles
  const hasClientAccess =
    role === "Admin" || role === "Client";

  // Select navigation based on existing mode
  const navigationSections =
    mode === "tax-account-client"
      ? taxAccountClientNavigation
      : mode === "tax-account"
        ? taxAccountNavigation
        : generalNavigation;

  return (
    <aside className="sidebar">
      <nav
        className="sidebar-navigation"
        aria-label="Main navigation"
      >
        {navigationSections.map(({ section, items }) => {

          // Admin and Client can see the same navigation
          const visibleItems = items.filter(
            (item) => !item.adminOnly || hasClientAccess
          );

          if (!visibleItems.length) {
            return null;
          }

          return (
            <div
              className="sidebar-section"
              key={section || "main"}
            >
              {section && (
                <h4 className="sidebar-heading">
                  {section}
                </h4>
              )}

              {visibleItems.map(({ label, icon }) => {

                const isActive =
                  mode !== "tax-account-client" &&
                  activeItem === label;

                return (
                  <button
                    key={label}
                    type="button"
                    className={`sidebar-item ${
                      isActive ? "active" : ""
                    }`}
                    onClick={() => onNavigate(label)}
                    aria-current={
                      isActive ? "page" : undefined
                    }
                  >
                    <span className="sidebar-icon">
                      {icon}
                    </span>

                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;