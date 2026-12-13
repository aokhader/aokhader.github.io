import Image from "next/image";
import { BlurFade } from "./ui/blur-fade";
import { Section } from "./ui/section";
import { alsoRoles, experiences } from "@/data";

const Experience = () => {
  return (
    <Section id="experience" eyebrow="// EXPERIENCE" title="Quests cleared.">
      <div className="grid gap-6 md:grid-cols-2">
        {experiences.map((role, i) => (
          <BlurFade key={role.company} inView delay={(i % 2) * 0.08}>
            <div className="nb-card flex h-full flex-col gap-2.5 p-6">
              <div className="font-mono text-[11.5px] font-semibold text-olive">
                {role.meta}
              </div>
              <div className="flex items-center gap-3">
                <Image
                  src={role.logo}
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 shrink-0 rounded-lg border-2 border-ink bg-cream object-contain p-1"
                />
                <h3 className="font-display text-2xl font-bold">
                  {role.company}{" "}
                  <span className="font-medium text-faint">— {role.title}</span>
                </h3>
              </div>
              <p className="text-[14.5px] leading-[1.6]">{role.desc}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-1">
                {role.metrics.map((metric) => (
                  <span key={metric} className="nb-metric">
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          </BlurFade>
        ))}
      </div>

      <BlurFade inView>
        <div className="nb-card mt-6 px-6 py-2" style={{ boxShadow: "4px 4px 0 var(--color-ink)" }}>
          <div className="py-3 font-mono text-[11.5px] font-semibold text-faint">ALSO</div>
          {alsoRoles.map((role) => {
            const rowClass = "flex flex-wrap items-baseline gap-x-3.5 gap-y-1 py-2.5";
            const row = (
              <>
                <span className="min-w-[250px] text-[14.5px] font-semibold">{role.company}</span>
                <span className="flex-1 text-[13.5px] text-muted">{role.title}</span>
                <span className="font-mono text-xs text-faint">{role.dates}</span>
                <span
                  aria-hidden
                  className="w-3 text-center font-mono text-sm font-semibold text-olive group-open:rotate-45"
                >
                  {role.desc && "+"}
                </span>
              </>
            );

            return role.desc ? (
              <details key={role.company} className="group border-t border-dashed border-rule">
                <summary
                  className={`${rowClass} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
                >
                  {row}
                </summary>
                <p className="max-w-[820px] pb-3 text-[14.5px] leading-[1.6]">{role.desc}</p>
                {role.metrics && (
                  <div className="flex flex-wrap gap-2 pb-4">
                    {role.metrics.map((metric) => (
                      <span key={metric} className="nb-metric">
                        {metric}
                      </span>
                    ))}
                  </div>
                )}
              </details>
            ) : (
              <div key={role.company} className={`${rowClass} border-t border-dashed border-rule`}>
                {row}
              </div>
            );
          })}
        </div>
      </BlurFade>
    </Section>
  );
};

export default Experience;
