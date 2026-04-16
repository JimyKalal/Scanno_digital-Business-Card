export type Orientation = 'horizontal' | 'vertical';

export interface StyleConfig {
    container: string;      // Tailwind classes for the main card (bg, border, shadow, etc.)
    header: string;         // Classes for the header area
    content: string;        // Classes for the main content area
    avatarWrapper?: string; // Classes for the avatar container
    avatarImage?: string;   // Classes for the avatar itself
    name: string;           // Classes for the name text
    title: string;          // Classes for the title text
    company: string;        // Classes for the company text
    linkContainer: string;  // Classes for the grid/flex container of links
    linkItem: string;       // Classes for each individual link
    linkIcon?: string;      // Classes for the icon inside links
    button?: string;        // Classes for the "View Profile" button
}

export interface TemplateConfig {
    id: string;
    name: string;
    orientation: Orientation;
    styles: StyleConfig;
    config?: {
        showAvatar?: boolean;
        showLogo?: boolean;
        maxLinks?: number;
        divider?: boolean;
    };
}
