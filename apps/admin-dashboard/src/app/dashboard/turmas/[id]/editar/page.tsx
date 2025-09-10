import Breadcrumbs from "@/components/ui/breadcrumbs";
import EditTurmaForm from "@/components/turmas/edit-form";
import { getTurmas } from "@/lib/api";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";

type Turma = {
  id: string;
  nome: string;
  ano: string;
};

export default async function Page({ params }: { params: { id: string } }) {
  // 🔑 Pega o token do cookie no SSR
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return <p>Você precisa estar logado para acessar esta página.</p>;
  }

  let turma: Turma | null = null;

  try {
    const turmas: Turma[] = await getTurmas(token); // ✅ token passado
    turma = turmas.find((t: Turma) => t.id === params.id) || null;
  } catch (err) {
    console.error("Erro ao buscar turmas:", err);
    turma = null;
  }

  if (!turma) {
    notFound();
  }

  return (
    <main className="p-6">
      <Breadcrumbs
        breadcrumbs={[
          { label: "Turmas", href: "/dashboard/turmas" },
          {
            label: "Editar Turma",
            href: `/dashboard/turmas/${params.id}/editar`,
            active: true,
          },
        ]}
      />
      <div className="mt-6">
        <EditTurmaForm turma={turma} token={token} />
      </div>
    </main>
  );
}
