import { Users, Building, Users2 } from "lucide-react";
import { getAlunos, getTurmas, getSquads } from "@/lib/api";
import { lusitana } from "@/components/ui/fonts";
import { cookies } from "next/headers";

const iconMap = {
  alunos: Users,
  turmas: Building,
  squads: Users2,
};

async function Card({
  title,
  type,
  token,
}: {
  title: string;
  type: "alunos" | "turmas" | "squads";
  token: string;
}) {
  const Icon = iconMap[type];
  let value: number | string;

  try {
    if (type === "alunos") value = (await getAlunos(token)).length;
    else if (type === "turmas") value = (await getTurmas(token)).length;
    else value = (await getSquads(token)).length;
  } catch (error) {
    console.error("Database Error:", error);
    value = "N/A";
  }

  return (
    <div className="rounded-xl bg-white p-2 shadow-sm">
      <div className="flex p-4">
        {Icon ? <Icon className="h-5 w-5 text-gray-700" /> : null}
        <h3 className="ml-2 text-sm font-medium">{title}</h3>
      </div>
      <p
        className={`${lusitana.className} truncate rounded-xl bg-white px-4 py-8 text-center text-2xl`}
      >
        {value}
      </p>
    </div>
  );
}

export default async function CardWrapper() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return <p>Você precisa estar logado para acessar estas informações.</p>;

  return (
    <>
      <Card title="Total de Alunos" type="alunos" token={token} />
      <Card title="Total de Turmas" type="turmas" token={token} />
      <Card title="Total de Squads" type="squads" token={token} />
    </>
  );
}
