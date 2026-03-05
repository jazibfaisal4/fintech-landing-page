/** Props for a single feature card in the WhyChoose grid. */
export interface FeatureCardProps {
    /** Title displayed on the card */
    title: string;
    /** Description text below the title */
    description: string;
    /** Tailwind background color class for the icon circle (e.g. "bg-purple-200") */
    iconColor: string;
}

export default function FeatureCard({
    title,
    description,
    iconColor,
}: FeatureCardProps) {
    return (
        <div className="flex items-start gap-6 bg-white rounded-xl p-10 lg:p-16">
            <div
                className={`w-12 h-12 rounded-full shrink-0 ${iconColor}`}
                aria-hidden="true"
            />
            <div>
                <h3 className="font-semibold text-2xl pb-2">{title}</h3>
                <p className="text-muted text-base mt-2 max-w-[260px]">
                    {description}
                </p>
            </div>
        </div>
    );
}
