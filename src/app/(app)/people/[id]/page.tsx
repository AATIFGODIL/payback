import { notFound } from "next/navigation";
import { getPerson, people } from "@/lib/data";
import Profile from "./profile";

export function generateStaticParams() {
  return people.map((p) => ({ id: p.id }));
}

export default async function PersonPage({ params }: PageProps<"/people/[id]">) {
  const { id } = await params;
  const person = getPerson(id);
  if (!person) notFound();
  return <Profile person={person} />;
}
