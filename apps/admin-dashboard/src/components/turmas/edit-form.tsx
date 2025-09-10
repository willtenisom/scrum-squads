"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { updateTurma } from "@/lib/api";

interface EditTurmaFormProps {
  turma: { id: string; nome: string };
  token: string; // ⚡ token obrigatório
}

export default function EditTurmaForm({ turma, token }: EditTurmaFormProps) {
  const [nome, setNome] = useState(turma.nome);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) return;

    setLoading(true);
    try {
      const payload = { nome };
      const updated = await updateTurma(turma.id, payload, token); // ⚡ envia token
      console.log("✅ Turma atualizada com sucesso:", updated);
    } catch (err) {
      console.error("❌ Erro ao atualizar turma:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-4 bg-white rounded-lg border max-w-md"
    >
      <div>
        <label className="block text-sm font-medium mb-1">Nome</label>
        <input
          type="text"
          name="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="w-full rounded-md border px-3 py-2"
          required
        />
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? "Salvando..." : "Salvar alterações"}
      </Button>
    </form>
  );
}
