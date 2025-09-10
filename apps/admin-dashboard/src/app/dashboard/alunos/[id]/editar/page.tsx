import EditForm from "@/components/alunos/edit-form";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import { getAlunos, getTurmas, getSquads } from "@/lib/api";
import { cookies } from "next/headers";

type Turma = { id: string; nome: string };
type Squad = { id: string; name: string; turma_id?: string };
type Aluno = {
  id: string;
  nome: string;
  email: string;
  turma_id: string;
  squad_id?: string;
};

interface PageProps {
  params: { id: string } | Promise<{ id: string }>;
  searchParams?: { query?: string; page?: string };
}

export default async function Page({ params, searchParams }: PageProps) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return <p>Você precisa estar logado para acessar esta página.</p>;
  }

  // ✅ Await params antes de usar
  const resolvedParams = await params;
  const alunoId = resolvedParams.id;

  let aluno: Aluno | undefined;
  let turmas: Turma[] = [];
  let squads: Squad[] = [];

  try {
    const allAlunos: Aluno[] = await getAlunos(token);
    aluno = allAlunos.find((a) => a.id === alunoId);

    turmas = await getTurmas(token);
    squads = await getSquads(token);
  } catch (err) {
    console.error("Erro ao buscar dados:", err);
  }

  if (!aluno) return <div>Aluno não encontrado</div>;

  return (
    <div className="w-full space-y-6">
      <div className="flex w-full items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-black">
          Editar Aluno
        </h1>
      </div>

      <Breadcrumbs
        breadcrumbs={[
          { label: "Alunos", href: "/dashboard/alunos" },
          {
            label: "Editar Aluno",
            href: `/dashboard/alunos/${aluno.id}/editar`,
            active: true,
          },
        ]}
      />

      <div className="mt-6">
        <EditForm
          aluno={aluno}
          turmas={turmas}
          squads={squads}
          token={token}
        />
      </div>
    </div>
  );
}
