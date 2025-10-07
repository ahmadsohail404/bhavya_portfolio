import { Card, CardContent } from "@/components/ui/card";

export default function WorkshopList({ items }: { items: string[] }) {
  return (
    <Card>
      <CardContent className="p-5">
        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-neutral-800 list-disc pl-5">
          {items.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
