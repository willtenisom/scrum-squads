import Pagination from "@/components/ui/pagination";
import Search from "@/components/ui/search";
import Table from "@/components/turmas/table";
import { CreateTurma } from "@/components/turmas/buttons";
import { InvoicesTableSkeleton } from "@/components/ui/skeletons";
import { Suspense } from "react";
import { getTurmas } from "@/lib/api"; 
import { cookies } from "next/headers";

interface Turma {
  id: string;
  nome: string;
  ano: string;
}

export default async function Page({
  searchParams,
}: {
  searchParams?: { query?: string; page?: string };
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return <p>Você precisa estar logado para acessar esta página.</p>;

  const query = searchParams?.query || "";
  const currentPage = Number(searchParams?.page) || 1;

  let turmas: Turma[] = [];

  try {
    turmas = await getTurmas(token); // pega todas as turmas do backend
  } catch (err) {
    console.error("Erro ao buscar turmas:", err);
  }

  // Filtro local para busca (opcional)
  const filteredTurmas = turmas.filter((t) =>
    t.nome.toLowerCase().includes(query.toLowerCase())
  );

  // Paginação local
  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredTurmas.length / itemsPerPage);
  const paginatedTurmas = filteredTurmas.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full space-y-6">
      <div className="flex w-full items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-black">Turmas</h1>
      </div>

      <div className="flex items-center justify-between gap-2">
        <Search placeholder="Buscar turmas..." />
        <CreateTurma /> {/* Não passa token aqui, não precisa */}
      </div>

      <Suspense fallback={<InvoicesTableSkeleton />}>
        <div className="mt-6">
          <Table turmas={paginatedTurmas} />
        </div>
      </Suspense>

      <div className="flex w-full justify-center">
        <Pagination totalPages={totalPages} currentPage={currentPage} />
      </div>
    </div>
  );
}
