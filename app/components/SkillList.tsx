import { Card, CardContent } from "@/components/ui/card";
import { Wrench, Palette, BookOpenText, Users } from "lucide-react";

export default function SkillList() {
  const rows = [
    {
      icon: Wrench,
      title: "Exhibition & Program",
      text: "Curatorial support, content editing, exhibit layout mapping, scheduling, on-site setup, documentation.",
    },
    {
      icon: Palette,
      title: "Design & Documentation",
      text: "AutoCAD · Rhino · Photoshop · InDesign · MS Office.",
    },
    {
      icon: BookOpenText,
      title: "Research",
      text: "Site & climate analysis, visual documentation, structured archiving.",
    },
    {
      icon: Users,
      title: "Collaboration",
      text: "Clear communication, team coordination, task tracking.",
    },
  ];
  return (
    <div className="grid sm:grid-cols-2 gap-5">
      {rows.map(({ icon: Icon, title, text }) => (
        <Card key={title} className="hover:shadow-lg transition">
          <CardContent className="p-5 flex gap-3">
            <div className="text-purple-700 mt-0.5">
              <Icon size={18} />
            </div>
            <div>
              <div className="font-medium">{title}</div>
              <div className="text-sm text-neutral-700">{text}</div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
