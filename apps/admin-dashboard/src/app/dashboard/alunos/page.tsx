"use client";

import { useState, useEffect } from "react";
import Pagination from "@/components/ui/pagination";
import Search from "@/components/ui/search";
import AlunosTable from "@/components/alunos/table";
import { CreateAluno } from "@/components/alunos/buttons";
import { InvoicesTableSkeleton } from "@/components/ui/skeletons";
import { getAlunos } from "@/lib/api";
import { Aluno } from "@/lib/alunos";


export default function Page() {
  const [alunos, setAlunos] = useState<Aluno[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Pega token do localStorage
  const [token, setToken] = useState<string | null>(null);
  useEffect(() => {
    const t = localStorage.getItem("token");
    setToken(t);
  }, []);

  // Busca alunos
  useEffect(() => {
    if (!token) return;

    const fetchAlunos = async () => {
      try {
        setLoading(true);
        const allAlunos = await getAlunos(token);

        // Normaliza os dados usando apenas _id do Mongo
        const normalized: Aluno[] = allAlunos.map((a) => {
  const generatedId = a._id?.toString() 
  return {
    _id: generatedId,
    id: generatedId,         
    nome: a.nome,
    email: a.email,
    turma_id: a.turma_id?.toString() || "",
    squad_id: a.squad_id?.toString(),
  };
});

        setAlunos(normalized);
      } catch (err) {
        console.error("Erro ao buscar alunos:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAlunos();
  }, [token]);

  if (!token) return <p>Você precisa estar logado para acessar esta página.</p>;

  // Filtra alunos por busca
  const filtered: Aluno[] = alunos.filter((a) =>
    a.nome.toLowerCase().includes(query.toLowerCase()) ||
    a.email.toLowerCase().includes(query.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated: Aluno[] = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full space-y-6">
      <div className="flex w-full items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-black">Alunos</h1>
      </div>

      <div className="flex items-center justify-between gap-2">
        <Search placeholder="Buscar alunos..." onChange={(val) => setQuery(val)} />
        <CreateAluno />
      </div>

      {loading ? (
        <InvoicesTableSkeleton />
      ) : (
        <>
          <AlunosTable
            alunos={paginated}
            token={token}
            setAlunos={setAlunos}
          />
          <div className="flex w-full justify-center">
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
            />
          </div>
        </>
      )}
    </div>
  );
}
