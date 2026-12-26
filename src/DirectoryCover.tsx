import {
  AudioLines, Bot, Braces, ChartColumn, ClipboardCheck, CloudSun,
  Database, FileScan, FolderKanban, GraduationCap, HeartPulse, Hospital,
  Layers, LayoutDashboard, Library, MessagesSquare, Network, NotebookPen,
  PanelsTopLeft, ShieldCheck, Smartphone, Sun, Target, Terminal, Ticket,
} from "lucide-react";
import { ProjectArt } from "./ProjectArt";
import type { projectGroups } from "./projects";

export type Project = (typeof projectGroups)[number]["projects"][number];

const covers = {
  university: "research", funding: "funding", airport: "screening",
  hearing: "hearing", member: "membership", concrete: "logistics", inventory: "enterprise",
  akira: Bot, extractor: FileScan, chat: MessagesSquare, voice: AudioLines,
  prompt: Library, reports: ChartColumn, gov: Network, governance: ShieldCheck,
  blueprint: Database, strategy: Target, weather: CloudSun, enterprise: LayoutDashboard,
  mobile: Smartphone, platform: Layers, survey: ClipboardCheck, performance: FolderKanban,
  clinic: Hospital, med: HeartPulse, courses: GraduationCap, swift: Terminal,
  registration: Ticket, solar: Sun, portfolio: PanelsTopLeft, flask: Braces, forms: NotebookPen,
} as const satisfies Record<Project[3], unknown>;

export function DirectoryCover({ slug }: { slug: Project[3] }) {
  const Icon = covers[slug];
  return (
    <svg aria-hidden="true" className="directory-cover" viewBox="0 0 400 265" preserveAspectRatio="xMidYMid slice">
      <foreignObject width="400" height="265">
        {typeof Icon === "string" ? <ProjectArt kind={Icon} /> : (
          <div className="project-art directory-icon">
            <div className="icon-sheet">
              <Icon size={88} strokeWidth={1.5} />
              <div><i /><i /><i /></div>
            </div>
          </div>
        )}
      </foreignObject>
    </svg>
  );
}
