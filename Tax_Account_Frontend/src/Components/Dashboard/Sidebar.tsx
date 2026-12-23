// import type { ReactNode } from "react";
// import {
//   HomeRegular,
//   MailRegular,
//   PeopleRegular,
//   CheckmarkCircleRegular,
//   DocumentTextRegular,
//   BookRegular,
//   CalendarRegular,
//   ClipboardTaskRegular,
//   ChatRegular,
//   SignatureRegular,
//   DocumentRegular,
//   ClockRegular,
//   BuildingRegular,
//   BranchForkRegular,
//   MegaphoneRegular,
//   PeopleTeamRegular,
//   DocumentBulletListRegular,
//   DocumentCopyRegular,
//   BotRegular,
//   PersonRegular,
// } from "@fluentui/react-icons";

// interface SidebarProps {
//   activeItem: string;
//   onNavigate: (item: string) => void;
//   role: string;
// }

// interface NavigationItem {
//   label: string;
//   icon: ReactNode;
//   adminOnly?: boolean;
// }

// interface NavigationSection {
//   section: string;
//   items: NavigationItem[];
// }

// const navigationSections: NavigationSection[] = [
//   {
//     section: "",
//     items: [
//       { label: "Dashboard", icon: <HomeRegular /> },
//       { label: "Emails", icon: <MailRegular /> },
//     ],
//   },
//   {
//     section: "Operations",
//     items: [
//       { label: "Clients", icon: <PeopleRegular />, adminOnly: true },
//       { label: "Tasks", icon: <CheckmarkCircleRegular />, adminOnly: true },
//       { label: "E-signatures", icon: <SignatureRegular />, adminOnly: true },
//       { label: "Deadlines", icon: <CalendarRegular />, adminOnly: true },
//     ],
//   },
//   {
//     section: "Sales",
//     items: [
//       { label: "Leads", icon: <PersonRegular />, adminOnly: true },
//       { label: "Quotes & Proposals", icon: <DocumentTextRegular />, adminOnly: true },
//       { label: "Letters", icon: <MailRegular />, adminOnly: true },
//       { label: "Chats", icon: <ChatRegular />, adminOnly: true },
//     ],
//   },
//   {
//     section: "Premium",
//     items: [
//       { label: "Timesheet", icon: <ClockRegular />, adminOnly: true },
//       { label: "Documents", icon: <DocumentRegular />, adminOnly: true },
//       { label: "Taxbot", icon: <BotRegular />, adminOnly: true },
//       { label: "Decision trees", icon: <BranchForkRegular />, adminOnly: true },
//       { label: "Bulk Operations", icon: <DocumentCopyRegular />, adminOnly: true },
//     ],
//   },
//   {
//     section: "Marketing",
//     items: [
//       { label: "Letter campaign", icon: <MegaphoneRegular />, adminOnly: true },
//     ],
//   },
//   {
//     section: "Reports",
//     items: [
//       { label: "Manual timesheet", icon: <ClipboardTaskRegular />, adminOnly: true },
//       { label: "Teams", icon: <PeopleTeamRegular />, adminOnly: true },
//       { label: "Reports", icon: <DocumentBulletListRegular />, adminOnly: true },
//       { label: "Resources", icon: <BookRegular />, adminOnly: true },
//     ],
//   },
// ];

// const Sidebar = ({ activeItem, onNavigate, role }: SidebarProps) => {
//   const isAdmin = role === "Admin";

//   return (
//     <aside className="sidebar">
//       <nav className="sidebar-navigation" aria-label="Main navigation">
//         {navigationSections.map(({ section, items }) => {
//           const visibleItems = items.filter(
//             (item) => !item.adminOnly || isAdmin
//           );

//           if (!visibleItems.length) return null;

//           return (
//             <div className="sidebar-section" key={section || "main"}>
//               {section && (
//                 <h4 className="sidebar-heading">{section}</h4>
//               )}

//               {visibleItems.map(({ label, icon }) => (
//                 <button
//                   key={label}
//                   type="button"
//                   className={`sidebar-item ${
//                     activeItem === label ? "active" : ""
//                   }`}
//                   onClick={() => onNavigate(label)}
//                   aria-current={activeItem === label ? "page" : undefined}
//                 >
//                   <span className="sidebar-icon">{icon}</span>
//                   <span>{label}</span>
//                 </button>
//               ))}
//             </div>
//           );
//         })}
//       </nav>
//     </aside>
//   );
// };

// export default Sidebar;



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
      { label: "Quotes & Proposals", icon: <DocumentTextRegular />, adminOnly: true },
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
      { label: "Decision trees", icon: <BranchForkRegular />, adminOnly: true },
      { label: "Bulk Operations", icon: <DocumentCopyRegular />, adminOnly: true },
    ],
  },
  {
    section: "Marketing",
    items: [
      { label: "Letter campaign", icon: <MegaphoneRegular />, adminOnly: true },
    ],
  },
  {
    section: "Reports",
    items: [
      { label: "Manual timesheet", icon: <ClipboardTaskRegular />, adminOnly: true },
      { label: "Teams", icon: <PeopleTeamRegular />, adminOnly: true },
      { label: "Reports", icon: <DocumentBulletListRegular />, adminOnly: true },
      { label: "Resources", icon: <BookRegular />, adminOnly: true },
    ],
  },
];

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
      { label: "Report Format", icon: <DocumentTextRegular />, adminOnly: true },
      { label: "Accountants", icon: <PeopleTeamRegular />, adminOnly: true },
      { label: "Limited", icon: <BuildingRegular />, adminOnly: true },
      { label: "LLP", icon: <BranchForkRegular />, adminOnly: true },
      { label: "Partnership", icon: <PeopleRegular />, adminOnly: true },
      { label: "Individual", icon: <PersonRegular />, adminOnly: true },
      { label: "Trust", icon: <BookRegular />, adminOnly: true },
      { label: "Charitable Company", icon: <BuildingRegular />, adminOnly: true },
      { label: "Email Templates", icon: <MailRegular />, adminOnly: true },
      { label: "Bank Rules", icon: <ClipboardTaskRegular />, adminOnly: true },
    ],
  },
  {
    section: "SA Reports",
    items: [
      { label: "Data Request", icon: <DocumentBulletListRegular />, adminOnly: true },
      { label: "Tax Return Submission", icon: <DocumentCopyRegular />, adminOnly: true },
    ],
  },
];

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
      { label: "Trial Balances", icon: <DocumentBulletListRegular />, adminOnly: true },
      { label: "Annual Accounts", icon: <DocumentTextRegular />, adminOnly: true },
      { label: "AccaBot", icon: <BotRegular />, adminOnly: true },
    ],
  },
  {
    section: "Tax",
    items: [
      { label: "Tax Returns", icon: <DocumentRegular />, adminOnly: true },
      { label: "MTD Tax Returns", icon: <DocumentCopyRegular />, adminOnly: true },
      { label: "R40", icon: <ClipboardTaskRegular />, adminOnly: true },
    ],
  },
];

const Sidebar = ({
  activeItem,
  onNavigate,
  role,
  mode = "general",
}: SidebarProps) => {
  const isAdmin = role === "Admin";

  const navigationSections =
    mode === "tax-account-client"
      ? taxAccountClientNavigation
      : mode === "tax-account"
        ? taxAccountNavigation
        : generalNavigation;

  return (
    <aside className="sidebar">
      <nav className="sidebar-navigation" aria-label="Main navigation">
        {navigationSections.map(({ section, items }) => {
          const visibleItems = items.filter(
            (item) => !item.adminOnly || isAdmin
          );

          if (!visibleItems.length) return null;

          return (
            <div className="sidebar-section" key={section || "main"}>
              {section && (
                <h4 className="sidebar-heading">{section}</h4>
              )}

              {visibleItems.map(({ label, icon }) => (
                <button
                  key={label}
                  type="button"
                  className={`sidebar-item ${
                    mode !== "tax-account-client" && activeItem === label
                      ? "active"
                      : ""
                  }`}
                  onClick={() => onNavigate(label)}
                  aria-current={
                    mode !== "tax-account-client" && activeItem === label
                      ? "page"
                      : undefined
                  }
                >
                  <span className="sidebar-icon">{icon}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
