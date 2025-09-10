import Pagination from "@/components/ui/pagination";
import Search from "@/components/ui/search";
import Table from "@/components/squads/table";
import { CreateSquadButton } from "@/components/squads/buttons";
import { InvoicesTableSkeleton } from "@/components/ui/skeletons";
import { Suspense } from "react";
import { getSquads } from "@/lib/api";
import { cookies } from "next/headers";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ query?: string; page?: string }>; // ✅ await needed
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return <p>Você precisa estar logado para acessar esta página.</p>;
  }

  // ✅ resolve searchParams antes de usar
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const query = resolvedSearchParams.query || "";
  const currentPage = Number(resolvedSearchParams.page) || 1;
  const itemsPerPage = 10;

  let squads: any[] = [];
  let totalPages = 1;

  try {
    const allSquads = await getSquads(token);
    const filtered = allSquads.filter((s: any) =>
      s.name.toLowerCase().includes(query.toLowerCase())
    );

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    squads = filtered.slice(start, end);

    totalPages = Math.ceil(filtered.length / itemsPerPage); // totalPages baseado no total filtrado
  } catch (err) {
    console.error("Erro ao buscar squads:", err);
  }

  return (
    <div className="w-full space-y-6">
      <div className="flex w-full items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-black">Squads</h1>
      </div>

      <div className="flex items-center justify-between gap-2">
        <Search placeholder="Buscar squads..." />
        <CreateSquadButton />
      </div>

      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <div className="mt-6 overflow-hidden rounded-lg border">
          <Table squads={squads} />
        </div>
      </Suspense>

      <div className="flex w-full justify-center">
        <Pagination totalPages={totalPages} currentPage={currentPage} />
      </div>
    </div>
  );
}
