"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createTurma } from "@/lib/api";

type CreateTurmaFormProps = {
  token?: string; // token opcional
};

export default function CreateTurmaForm({ token }: CreateTurmaFormProps) {
  const [nome, setNome] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim()) return;

    setLoading(true);
    try {
      if (!token) throw new Error("Token não fornecido");
      const turma = await createTurma({ nome }, token); // passa token
      console.log("Turma criada com sucesso:", turma);
      setNome(""); // resetar input
    } catch (err) {
      console.error("Erro ao criar turma:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-4 p-4 bg-white rounded-lg border max-w-md"
    >
      <div>
        <label className="block text-sm font-medium mb-1">Nome</label>
        <input
          name="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="w-full rounded-md border px-3 py-2"
          required
        />
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? "Salvando..." : "Criar Turma"}
      </Button>
    </form>
  );
}
