"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EllipsisHorizontalIcon } from "@heroicons/react/24/outline";
import { UpdateAluno, DeleteAluno } from "./buttons";
import { deleteAluno } from "@/lib/api"; 

interface AlunosActionsProps {
  _id: string;       // ⚡ ID real do Mongo
  token: string;
  onDelete?: (_id: string) => void;
}

export default function AlunosActions({ _id, token, onDelete }: AlunosActionsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    console.log("[DEBUG] Iniciando delete", { _id, token });

    if (!_id || !token) {
      console.error("[DEBUG] ID ou token inválido:", { _id, token });
      return alert("ID ou token inválido");
    }

    try {
      setLoading(true);
      console.log("[DEBUG] Chamando deleteAluno...");
      const res = await deleteAluno(_id, token); 
      console.log("[DEBUG] deleteAluno retornou:", res);
      onDelete?.(_id);               
      console.log("[DEBUG] Removido do frontend:", _id);
    } catch (err: any) {
      console.error("[DEBUG] Erro ao deletar aluno:", err.message || err);
      alert("Erro ao deletar aluno: " + (err.message || "verifique o console"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative inline-block text-left">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="h-9 w-9 p-0"
      >
        <EllipsisHorizontalIcon className="h-5 w-5" />
      </Button>

      {isOpen && (
        <div className="origin-top-right absolute right-0 mt-2 w-40 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
          <div className="py-1">
            <UpdateAluno _id={_id} isMenu />
            <DeleteAluno _id={_id} isMenu onDelete={handleDelete} />
          </div>
        </div>
      )}
    </div>
  );
}
