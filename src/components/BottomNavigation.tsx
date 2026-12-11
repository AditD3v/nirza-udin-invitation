import {
    MailOpen,
    Heart,
    CalendarDays,
    MapPin,
    Images,
    Gift,
    MessageCircle,
} from "lucide-react";

import type {
    NavigationItem,
} from "../config";

const navigationIcons = {
    home: MailOpen,
    couple: Heart,
    event: CalendarDays,
    location: MapPin,
    gallery: Images,
    gift: Gift,
    rsvp: MessageCircle,
};

type BottomNavigationProps = {
    items: NavigationItem[];
    active: string;
    onNavigate: (id: string) => void;
};

export default function BottomNavigation({
    items,
    active,
    onNavigate,
}: BottomNavigationProps) {
    if (items.length === 0) {
        return null;
    }

    return (
        <nav
            className="bottom-nav"
            aria-label="Navigasi undangan"
        >
            {items.map((item) => {
                const Icon =
                    navigationIcons[item.icon];

                const isActive =
                    active === item.id;

                return (
                    <button
                        key={item.id}
                        type="button"
                        className={
                            `nav-item ${isActive
                                ? "nav-active"
                                : ""
                            }`
                        }
                        aria-current={
                            isActive
                                ? "location"
                                : undefined
                        }
                        onClick={() =>
                            onNavigate(item.id)
                        }
                    >
                        <span className="nav-icon">
                            <Icon
                                size={17}
                                strokeWidth={1.6}
                            />
                        </span>

                        <span className="nav-label">
                            {item.label}
                        </span>
                    </button>
                );
            })}
        </nav>
    );
}