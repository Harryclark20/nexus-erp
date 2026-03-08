"use client";
import { Bell, Search, Settings, HelpCircle } from "lucide-react";
import { usePathname } from "next/navigation";

const pageTitles: Record<string, { title: string; breadcrumb: string }> = {
    "/": { title: "Dashboard", breadcrumb: "NexusERP / Overview" },
    "/inventory": { title: "Inventory", breadcrumb: "NexusERP / Operations / Inventory" },
    "/sales": { title: "Sales & Orders", breadcrumb: "NexusERP / Operations / Sales" },
    "/customers": { title: "Customers", breadcrumb: "NexusERP / Operations / Customers" },
    "/finance": { title: "Finance", breadcrumb: "NexusERP / Finance & People / Finance" },
    "/hr": { title: "HR & Employees", breadcrumb: "NexusERP / Finance & People / HR" },
    "/reports": { title: "Reports & Analytics", breadcrumb: "NexusERP / Intelligence / Reports" },
    "/settings": { title: "Settings", breadcrumb: "NexusERP / Intelligence / Settings" },
};

export default function Topbar() {
    const pathname = usePathname();
    const page = pageTitles[pathname] ?? { title: "NexusERP", breadcrumb: "NexusERP" };

    return (
        <header className="topbar">
            <div className="topbar-left">
                <span className="topbar-title">{page.title}</span>
                <span className="topbar-breadcrumb">{page.breadcrumb}</span>
            </div>
            <div className="topbar-right">
                <div className="topbar-search">
                    <Search size={14} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                    <input placeholder="Search anything..." id="global-search" />
                </div>
                <button className="topbar-icon-btn" id="help-btn" aria-label="Help">
                    <HelpCircle size={16} />
                </button>
                <button className="topbar-icon-btn" id="notifications-btn" aria-label="Notifications">
                    <Bell size={16} />
                    <span className="notification-dot" />
                </button>
                <button className="topbar-icon-btn" id="settings-btn" aria-label="Settings">
                    <Settings size={16} />
                </button>
                <div className="topbar-user" id="topbar-user-menu">
                    <div className="topbar-avatar">AD</div>
                    <span className="topbar-username">Admin</span>
                </div>
            </div>
        </header>
    );
}
