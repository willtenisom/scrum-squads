"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type Turma = { id: string; nome: string };
type Squad = { id: string; name: string };
type Aluno = { id: string; nome: string };
type Daily = {
  id: string;
  turma_id: string;
  squad_id?: string;
  aluno_id: string;
  done: string;
  blocker?: string;
  module?: string;
  section?: string;
  item?: string;
};

export default function EditForm({
  daily,
  turmas,
  squads,
  alunos,
}: {
  daily: Daily;
  turmas: Turma[];
  squads: Squad[];
  alunos: Aluno[];
}) {
  const [form, setForm] = useState({
    turma_id: daily.turma_id,
    squad_id: daily.squad_id || "",
    aluno_id: daily.aluno_id,
    done: daily.done,
    blocker: daily.blocker || "",
    module: daily.module || "",
    section: daily.section || "",
    item: daily.item || "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Dados editados:", { id: daily.id, ...form });
    // Aqui você pode fazer o PUT/PATCH na API
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded-lg border">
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
          {turmas.map((t) => (
            <option key={t.id} value={t.id}>
              {t.nome}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Squad</label>
        <select
          name="squad_id"
          value={form.squad_id}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
        >
          <option value="">Selecione um squad (opcional)</option>
          {squads.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Aluno</label>
        <select
          name="aluno_id"
          value={form.aluno_id}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
          required
        >
          <option value="">Selecione um aluno</option>
          {alunos.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nome}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">O que fez hoje?</label>
        <input
          type="text"
          name="done"
          value={form.done}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Impedimentos</label>
        <input
          type="text"
          name="blocker"
          value={form.blocker}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Módulo</label>
        <input
          type="text"
          name="module"
          value={form.module}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Seção</label>
        <input
          type="number"
          name="section"
          value={form.section}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Item</label>
        <input
          type="number"
          name="item"
          value={form.item}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <Button type="submit">Salvar alterações</Button>
    </form>
  );
}
