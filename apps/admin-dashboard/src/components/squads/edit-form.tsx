"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { updateSquad } from "@/lib/api";

type Squad = {
  id: string;
  nome: string;
  turma?: string;
};

interface Props {
  squad: Squad;
  token: string; // token necessário para autenticação
}

export default function EditSquadForm({ squad, token }: Props) {
  const [nome, setNome] = useState(squad.nome);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) return;

    setLoading(true);
    try {
      const payload = { nome };
      const updated = await updateSquad(squad.id, payload, token); // ⚡ envio do token
      console.log("✅ Squad atualizado com sucesso:", updated);
    } catch (err) {
      console.error("❌ Erro ao atualizar squad:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <div>
        <label className="block text-sm font-medium">Nome do Squad</label>
        <Input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite o nome do squad"
          required
        />
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? "Atualizando..." : "Atualizar"}
      </Button>
    </form>
  );
}
