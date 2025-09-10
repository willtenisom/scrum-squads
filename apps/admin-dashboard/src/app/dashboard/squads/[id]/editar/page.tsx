import EditSquadForm from "@/components/squads/edit-form";
import { getSquads } from "@/lib/api";
import { cookies } from "next/headers";

type Squad = {
  id: string;
  nome: string;
  turma_id?: string;
};

export default async function Page({ params }: { params: { id: string } }) {
  const id = params.id;

  // 🔑 Pega o token do cookie no SSR
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return <p>Você precisa estar logado para acessar esta página.</p>;
  }

  let squad: Squad | undefined;

  try {
    const allSquadsRaw = await getSquads(token); // ✅ token passado
    const allSquads: Squad[] = allSquadsRaw.map((s: any) => ({
      id: s.id,
      nome: s.name,
      turma_id: s.turma_id,
    }));

    squad = allSquads.find((s) => s.id === id);
  } catch (err) {
    console.error("Erro ao buscar squad:", err);
  }

  if (!squad) {
    return <div>Squad não encontrado</div>;
  }

  return (
    <main className="p-6">
      <EditSquadForm squad={squad} token={token} />
    </main>
  );
}
