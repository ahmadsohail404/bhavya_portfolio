import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function ExperienceItem({
  org,
  orgLink,
  role,
  period,
  bullets,
}: {
  org: string;
  orgLink?: string;
  role: string;
  period: string;
  bullets: string[];
}) {
  return (
    <Card className="relative hover:shadow-lg transition-all duration-300 hover:-translate-y-[2px]">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-purple-600/70 via-fuchsia-500/70 to-purple-600/70 rounded-t-2xl" />
      <CardHeader className="pb-0">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1">
          <div>
            <h3 className="font-medium text-neutral-900">
              {orgLink ? (
                <a
                  href={orgLink}
                  className="inline-flex items-center gap-1 hover:text-purple-700"
                  target="_blank"
                >
                  {org} <ExternalLink size={16} />
                </a>
              ) : (
                org
              )}
            </h3>
            <p className="text-sm text-neutral-600">{role}</p>
          </div>
          <span className="text-sm text-neutral-500">{period}</span>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="list-disc pl-5 mt-3 space-y-1.5 text-sm text-neutral-800">
          {bullets.map((b, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: boldify(b) }} />
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
function boldify(s: string) {
  return s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}
