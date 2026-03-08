"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard, Package, ShoppingCart, Users, DollarSign,
    UserCheck, BarChart3, Settings, Zap, LogOut, ChevronRight
} from "lucide-react";

const navItems = [
    {
        section: "Overview",
        items: [
            { label: "Dashboard", href: "/", icon: LayoutDashboard },
        ],
    },
    {
        section: "Operations",
        items: [
            { label: "Inventory", href: "/inventory", icon: Package, badge: "3" },
            { label: "Sales & Orders", href: "/sales", icon: ShoppingCart },
            { label: "Customers", href: "/customers", icon: Users },
        ],
    },
    {
        section: "Finance & People",
        items: [
            { label: "Finance", href: "/finance", icon: DollarSign },
            { label: "HR & Employees", href: "/hr", icon: UserCheck },
        ],
    },
    {
        section: "Intelligence",
        items: [
            { label: "Reports", href: "/reports", icon: BarChart3 },
            { label: "Settings", href: "/settings", icon: Settings },
        ],
    },
];

export default function Sidebar() {
    const pathname = usePathname();
    return (
        <aside className="sidebar">
            {/* Logo */}
            <div className="sidebar-logo">
                <div className="sidebar-logo-icon">N</div>
                <div className="sidebar-logo-text">
                    <span className="sidebar-logo-name">NexusERP</span>
                    <span className="sidebar-logo-tagline">Enterprise Suite</span>
                </div>
            </div>

            {/* Nav */}
            <nav className="sidebar-nav">
                {navItems.map((group) => (
                    <div key={group.section}>
                        <div className="sidebar-section-label">{group.section}</div>
                        {group.items.map(({ label, href, icon: Icon, badge }) => {
                            const active = pathname === href;
                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`sidebar-nav-item${active ? " active" : ""}`}
                                    id={`nav-${label.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                                >
                                    <Icon className="nav-icon" size={18} />
                                    <span style={{ flex: 1 }}>{label}</span>
                                    {badge && <span className="nav-badge">{badge}</span>}
                                    {active && <ChevronRight size={14} style={{ color: "var(--accent-primary-light)", opacity: 0.7 }} />}
                                </Link>
                            );
                        })}
                    </div>
                ))}
            </nav>

            {/* Footer */}
            <div className="sidebar-footer">
                <div className="sidebar-user">
                    <div className="user-avatar">AD</div>
                    <div className="user-info">
                        <div className="user-name">Admin User</div>
                        <div className="user-role">Super Admin</div>
                    </div>
                    <LogOut size={15} style={{ color: "var(--text-muted)", flexShrink: 0 }} />
                </div>
            </div>
        </aside>
    );
}
