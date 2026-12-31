import { Activity, AudioLines, MessagesSquare, Mic, Music, PenLine, Users } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { activities, activityGroups, type Activity as ActivityItem } from "@/data/extracurricular";

const icons: Record<ActivityItem["icon"], typeof Music> = {
  music: Music,
  mic: Mic,
  audio: AudioLines,
  pen: PenLine,
  activity: Activity,
  message: MessagesSquare,
  users: Users,
};

function Tile({ a }: { a: ActivityItem }) {
  const Icon = icons[a.icon];
  return (
    <li className="glass glass-lift flex min-w-0 items-start gap-4 rounded-2xl p-5">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-accent/10 text-accent-ink">
        <Icon size={20} aria-hidden />
      </span>
      <div className="min-w-0">
        <p className="display break-words text-2xl leading-tight">{a.label}</p>
        {a.note && <p className="mt-1.5 text-sm leading-snug text-muted">{a.note}</p>}
      </div>
    </li>
  );
}

/** Seven activities in the supplied order, presented as three groups: expression, participation, teamwork. */
export function Extracurricular() {
  const group = (id: ActivityItem["group"]) => activities.filter((a) => a.group === id);
  const meta = (id: ActivityItem["group"]) => activityGroups.find((g) => g.id === id)!;

  const Panel = ({ id, cols = "" }: { id: ActivityItem["group"]; cols?: string }) => (
    <Card tone="raised" className="h-full p-6 sm:p-8">
      <h3 className="eyebrow">{meta(id).title}</h3>
      <p className="mt-2 text-sm text-muted">{meta(id).blurb}</p>
      <ul className={`mt-6 grid grid-cols-1 gap-4 ${cols}`}>
        {group(id).map((a) => (
          <Tile key={a.id} a={a} />
        ))}
      </ul>
    </Card>
  );

  return (
    <section id="extracurricular" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Extracurricular"
            title={<>Extracurricular <em>Activities</em></>}
            description="Interests, participation and abilities beyond the code: the voice, the pen, the court and the team."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_2fr]">
          <Reveal className="lg:col-span-2">
            <Panel id="creative" cols="sm:grid-cols-2 lg:grid-cols-4" />
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <Panel id="participation" />
          </Reveal>
          <Reveal delay={0.16} className="h-full">
            <Panel id="ability" cols="sm:grid-cols-2" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
