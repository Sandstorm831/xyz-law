import { cn } from "@/lib/utils";
import { expertiseAreas } from "@/config/practiceAreasInfo";

export function ExpertiseSection() {
  return (
    <div
      id="practiceareas"
      className="flex flex-col justify-center text-[#0B3754] w-full px-4 mt-12 pt-20"
    >
      <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-center">
        Practice Areas
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  relative z-10 py-2 max-w-7xl mx-auto">
        {expertiseAreas.map((feature, index) => (
          <Expertise key={feature.title} {...feature} index={index} />
        ))}
      </div>
    </div>
  );
}

const Expertise = ({
  title,
  description,
  icon,
  index,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div className={cn("flex flex-col  py-10 relative group/feature")}>
      {index % 2 == 0 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-linear-to-t from-neutral-100 to-transparent pointer-events-none" />
      )}
      {index % 2 == 1 && (
        <div className="opacity-0 group-hover/feature:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-linear-to-b from-neutral-100 to-transparent pointer-events-none" />
      )}
      <div className="mb-4 relative z-10 px-10 text-[#234b65]">{icon}</div>
      <div className="text-lg font-bold mb-2 relative z-10 px-10">
        <div className="absolute left-0 inset-y-0 h-6 group-hover/feature:h-8 w-1 rounded-tr-full rounded-br-full bg-neutral-300 group-hover/feature:bg-blue-500 transition-all duration-200 origin-center" />
        <span className="group-hover/feature:translate-x-2 transition duration-200 inline-block text-[#0B3754]">
          {title}
        </span>
      </div>
      <p className="text-sm text-[#234b65] w-full relative z-10 px-10 whitespace-pre-line">
        {description}
      </p>
    </div>
  );
};
