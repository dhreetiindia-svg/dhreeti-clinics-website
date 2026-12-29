import type { ReactNode } from "react";

/** Service card with photo, icon, title and description. Used on the home page and the Services page. */
export function ServiceCard({
  icon,
  image,
  title,
  doctor,
  desc,
  highlight,
}: {
  icon: ReactNode;
  image?: string;
  title: string;
  doctor?: string;
  desc: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl overflow-hidden bg-card border ${highlight ? "border-primary shadow-soft" : "border-border"} hover:shadow-card transition-shadow flex flex-col card-3d`}
    >
      {image && <img src={image} alt={`${title} at Dhreeti Clinic, Arrah`} loading="lazy" className="h-44 w-full object-cover" />}
      <div className="p-6 flex-1 flex flex-col">
        <div className="h-12 w-12 rounded-xl bg-secondary text-primary inline-flex items-center justify-center mb-4">{icon}</div>
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        {doctor && <div className="text-sm text-primary font-semibold mt-1">{doctor}</div>}
        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

/** Doctor card with initials, name, qualifications and a short description. */
export function DoctorCard({ name, specialty, desc }: { name: string; specialty: string; desc: string }) {
  const words = name.split(" ");
  return (
    <div className="rounded-2xl bg-card border border-border p-6 shadow-card flex gap-4 card-3d">
      <div className="h-20 w-20 rounded-2xl bg-gradient-hero text-white inline-flex items-center justify-center text-2xl font-bold shrink-0">
        {words[1]?.[0]}
        {words[2]?.[0]}
      </div>
      <div>
        <h3 className="text-xl font-bold">{name}</h3>
        <div className="text-sm text-primary font-semibold">{specialty}</div>
        <p className="text-sm text-muted-foreground mt-2">{desc}</p>
      </div>
    </div>
  );
}
