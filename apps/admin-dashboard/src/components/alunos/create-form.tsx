"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createAluno } from "@/lib/api";

type Turma = { id: string; nome: string }; // normalizado do backend
type Squad = { id: string; name: string; turma_id?: string }; // normalizado do backend

interface CreateFormProps {
  turmas: Turma[];
  squads: Squad[];
  token: string;
}

export default function CreateForm({ turmas, squads, token }: CreateFormProps) {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    turma: "", // vai armazenar o ID do backend
    squad: "", // opcional
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.nome || !formData.email || !formData.turma) {
      alert("Preencha nome, email e selecione uma turma!");
      return;
    }

    try {
      const payload = {
        nome: formData.nome,
        email: formData.email,
        turma: formData.turma, // obrigatório
        squad: formData.squad || undefined, // opcional
      };

      console.log("Payload enviado:", payload);

      const aluno = await createAluno(payload, token);
      console.log("Aluno adicionado com sucesso:", aluno);

      setFormData({ nome: "", email: "", turma: "", squad: "" });
    } catch (err) {
      console.error("Erro ao adicionar aluno:", err);
      alert("Erro ao adicionar aluno. Verifique o console.");
    }
  };

  const squadsFiltrados = formData.turma
    ? squads.filter((s) => s.turma_id === formData.turma)
    : [];

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-white rounded-lg border">
      <div>
        <label className="block text-sm font-medium mb-1">Nome</label>
        <input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full rounded-md border px-3 py-2"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Turma</label>
        <select
          name="turma"
          value={formData.turma}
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

      {formData.turma && squadsFiltrados.length > 0 && (
        <div>
          <label className="block text-sm font-medium mb-1">Squad (opcional)</label>
          <select
            name="squad"
            value={formData.squad}
            onChange={handleChange}
            className="w-full rounded-md border px-3 py-2"
          >
            <option value="">Selecione um squad</option>
            {squadsFiltrados.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <Button type="submit">Adicionar Aluno</Button>
    </form>
  );
}
