"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { updateAluno } from "@/lib/api";

type Turma = { id: string; nome: string };
type Squad = { id: string; name: string; turma_id?: string };
type Aluno = {
  id: string;
  nome: string;
  turma_id: string;
  squad_id?: string;
};

type Props = {
  aluno: Aluno;
  turmas: Turma[];
  squads: Squad[];
  token: string; // necessário para autenticação
};

export default function EditForm({ aluno, turmas, squads, token }: Props) {
  const router = useRouter(); // ⚡ hook para navegação
  const [form, setForm] = useState({
    nome: aluno.nome,
    turma_id: aluno.turma_id,
    squad_id: aluno.squad_id || "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        nome: form.nome,
        turma: form.turma_id,
        squad: form.squad_id || undefined,
      };

      await updateAluno(aluno.id, payload, token);
      console.log("Aluno atualizado com sucesso");

      // ⚡ Redireciona para a lista de alunos
      router.push("/dashboard/alunos");
    } catch (err) {
      console.error("Erro ao atualizar aluno:", err);
      alert("Erro ao atualizar aluno. Veja o console para detalhes.");
    } finally {
      setLoading(false);
    }
  };

  const squadsFiltrados = form.turma_id
    ? squads.filter(s => s.turma_id === form.turma_id)
    : [];

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded-lg border">
      <div>
        <label className="block text-sm font-medium mb-1">Nome</label>
        <input
          type="text"
          name="nome"
          value={form.nome}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Turma</label>
        <select
          name="turma_id"
          value={form.turma_id}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
          required
        >
          <option value="">Selecione uma turma</option>
          {turmas.map(t => (
            <option key={t.id} value={t.id}>
              {t.nome}
            </option>
          ))}
        </select>
      </div>

      {form.turma_id && squadsFiltrados.length > 0 && (
        <div>
          <label className="block text-sm font-medium mb-1">Squad (opcional)</label>
          <select
            name="squad_id"
            value={form.squad_id}
            onChange={handleChange}
            className="w-full rounded-md border px-3 py-2"
          >
            <option value="">Selecione um squad</option>
            {squadsFiltrados.map(s => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <Button type="submit" disabled={loading}>
        {loading ? "Atualizando..." : "Salvar"}
      </Button>
    </form>
  );
}
