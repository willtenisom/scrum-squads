import Pagination from "@/components/ui/pagination";
import { InvoicesTableSkeleton } from "@/components/ui/skeletons";
import { Suspense } from "react";
import DailyForm from "@/components/daily/DailyForm";
import { getTurmas, getSquads, getAlunos } from "@/lib/api";
import { cookies } from "next/headers";

export default async function Page({
  searchParams,
}: {
  searchParams?: { page?: string };
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return <p>Você precisa estar logado para acessar esta página.</p>;
  }

  // ✅ Await searchParams antes de usar
  const params = searchParams ? await searchParams : {};
  const currentPage = Number(params.page) || 1;
  const itemsPerPage = 10;

  // Buscar dados do backend
  const turmasRaw = await getTurmas(token);
  const squadsRaw = await getSquads(token);
  const alunosRaw = await getAlunos(token);

  // Mapear _id → id para compatibilidade
  const turmas = turmasRaw.map((t: any) => ({ id: t._id, nome: t.nome }));
  const squads = squadsRaw.map((s: any) => ({
    id: s._id,
    nome: s.name,
    turma_id: s.turma_id,
  }));
  const alunos = alunosRaw.map((a: any) => ({
    id: a._id,
    nome: a.nome,
    turma_id: a.turma_id,
    squad_id: a.squad_id,
  }));

  const totalPages = Math.ceil(turmas.length / itemsPerPage);

  return (
    <div className="w-full space-y-6">
      {/* Título */}
      <div className="flex w-full items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-black">
          Daily Scrum - Registro por Squads
        </h1>
      </div>

      {/* Formulário Daily */}
      <Suspense fallback={<InvoicesTableSkeleton />}>
        <div className="mt-6 overflow-hidden rounded-lg border">
          <DailyForm turmas={turmas} squads={squads} alunos={alunos} />
        </div>
      </Suspense>

      {/* Paginação */}
      <div className="flex w-full justify-center">
        <Pagination totalPages={totalPages} currentPage={currentPage} />
      </div>
    </div>
  );
}
