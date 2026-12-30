import type { ReactNode } from "react";

/** Service card with photo, icon, title and description wrapped in interactive 3D depth. */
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
      className={`card-3d rounded-2xl overflow-hidden bg-card border ${highlight ? "border-primary shadow-soft" : "border-border shadow-card"} flex flex-col`}
    >
      {image && (
        <div className="overflow-hidden">
          <img
            src={image}
            alt={`${title} at Dhreeti Clinic, Arrah`}
            loading="lazy"
            className="card-3d-img h-44 w-full object-cover"
          />
        </div>
      )}
      <div className="p-6 flex-1 flex flex-col">
        <div className="icon-3d h-12 w-12 rounded-xl bg-secondary text-primary inline-flex items-center justify-center mb-4">
          {icon}
        </div>
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        {doctor && <div className="text-sm text-primary font-semibold mt-1">{doctor}</div>}
        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

/** Doctor card with real portrait (or initials fallback), name, qualifications and a short description in 3D depth. */
export function DoctorCard({
  name,
  specialty,
  desc,
  image,
}: {
  name: string;
  specialty: string;
  desc: string;
  image?: string;
}) {
  const words = name.split(" ");
  return (
    <div className="card-3d rounded-2xl bg-card border border-border p-6 shadow-card flex gap-4 items-start">
      {image ? (
        <div className="icon-3d h-24 w-24 sm:h-28 sm:w-28 rounded-2xl overflow-hidden shrink-0 border border-primary/15 shadow-soft bg-secondary/40">
          <img
            src={image}
            alt={`${name} — ${specialty}, Dhreeti Clinic, Arrah`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        </div>
      ) : (
        <div className="icon-3d h-20 w-20 rounded-2xl bg-gradient-hero text-white inline-flex items-center justify-center text-2xl font-bold shrink-0 shadow-soft">
          {words[1]?.[0]}
          {words[2]?.[0]}
        </div>
      )}
      <div>
        <h3 className="text-xl font-bold">{name}</h3>
        <div className="text-sm text-primary font-semibold">{specialty}</div>
        <p className="text-sm text-muted-foreground mt-2">{desc}</p>
      </div>
    </div>
  );
}
