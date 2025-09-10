"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

type Turma = { id: string; nome: string };
type Squad = { id: string; name: string };
type Aluno = { id: string; nome: string };

export default function CreateForm({
  turmas,
  squads,
  alunos,
}: {
  turmas: Turma[];
  squads: Squad[];
  alunos: Aluno[];
}) {
  const [formData, setFormData] = useState({
    turma_id: "",
    squad_id: "",
    aluno_id: "",
    done: "",
    blocker: "",
    module: "",
    section: "",
    item: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("Enviando daily:", formData);
    // POST da API
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded-lg border">
      <div>
        <label className="block text-sm font-medium mb-1">Turma</label>
        <select
          name="turma_id"
          value={formData.turma_id}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
          required
        >
          <option value="">Selecione uma turma</option>
          {turmas.map((turma) => (
            <option key={turma.id} value={turma.id}>
              {turma.nome}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Squad</label>
        <select
          name="squad_id"
          value={formData.squad_id}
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
          value={formData.aluno_id}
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
          value={formData.done}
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
          value={formData.blocker}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Módulo</label>
        <input
          type="text"
          name="module"
          value={formData.module}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Seção</label>
        <input
          type="number"
          name="section"
          value={formData.section}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Item</label>
        <input
          type="number"
          name="item"
          value={formData.item}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <Button type="submit">Adicionar Registro</Button>
    </form>
  );
}
