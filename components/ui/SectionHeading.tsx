import type { ReactNode } from "react";

/** Props for the reusable SectionHeading component. */
export interface SectionHeadingProps {
    /** Small colored label text (e.g. "Our Feature") */
    label: string;
    /** Large heading title */
    title: string;
    /** Optional description paragraph */
    description?: string;
    /** Alignment — defaults to left */
    align?: "left" | "center";
    /** Optional extra content rendered after the description */
    children?: ReactNode;
}

export default function SectionHeading({
    label,
    title,
    description,
    align = "left",
    children,
}: SectionHeadingProps) {
    const alignment = align === "center" ? "text-center" : "text-left";

    return (
        <div className={alignment}>
            <p className="font-bold text-primary text-xl">{label}</p>
            <h2 className="font-bold text-4xl lg:text-5xl py-4 max-w-[550px]">
                {title}
            </h2>
            {description && (
                <p className="text-muted font-normal text-base max-w-[500px]">
                    {description}
                </p>
            )}
            {children}
        </div>
    );
}
