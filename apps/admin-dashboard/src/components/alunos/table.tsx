"use client";

import { useState, useEffect } from "react";
import AlunosActions from "./alunosActions";
import { Aluno } from "@/lib/alunos";

interface AlunosTableProps {
  alunos: Aluno[];
  token: string;
  setAlunos?: (alunos: Aluno[]) => void; // opcional, do componente pai
}

export default function AlunosTable({ alunos, token, setAlunos }: AlunosTableProps) {
  const [alunosList, setAlunosList] = useState<Aluno[]>(alunos);

  // Sincroniza se a prop "alunos" mudar
  useEffect(() => {
    setAlunosList(alunos);
  }, [alunos]);

  const handleDelete = (id: string) => {
    const updated = alunosList.filter(a => a.id !== id);
    setAlunosList(updated);
    if (setAlunos) setAlunos(updated); // atualiza também no pai
  };

  return (
    <div className="rounded-md border">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2 pl-6 pr-3">Nome</th>
            <th className="text-left py-2 px-3">Email</th>
            <th className="text-left py-2 px-3">Turma</th>
            <th className="text-right py-2 pl-3 pr-6">Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunosList.length > 0 ? (
            alunosList.map(aluno => (
              <tr key={aluno.id} className="border-b last:border-none">
                <td className="py-3 pl-6 pr-3">{aluno.nome}</td>
                <td className="py-3 px-3">{aluno.email}</td>
                <td className="py-3 px-3">{aluno.turma_id}</td>
                <td className="py-3 pl-3 pr-6">
                  <div className="flex justify-end gap-2">
                    <AlunosActions
                      _id={aluno.id} // ⚡ usa id
                      token={token}
                      onDelete={handleDelete}
                    />
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="py-6 pl-6 pr-3 text-muted-foreground" colSpan={4}>
                Nenhum aluno encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}