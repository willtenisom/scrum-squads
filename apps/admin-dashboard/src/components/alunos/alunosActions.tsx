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
    console.log("🎯 [DEBUG] AlunosActions.handleDelete INICIANDO:", {
      _id,
      tokenPresent: !!token,
      tokenLength: token?.length || 0,
      tokenStart: token?.substring(0, 20) + "...",
      onDeletePresent: !!onDelete
    });

    if (!_id || !token) {
      console.error("❌ [DEBUG] AlunosActions.handleDelete VALIDAÇÃO FALHOU:", { 
        _id, 
        token,
        _idValid: !!_id,
        tokenValid: !!token
      });
      return alert("ID ou token inválido");
    }

    try {
      setLoading(true);
      console.log("⏳ [DEBUG] AlunosActions.handleDelete CHAMANDO deleteAluno...");
      
      const res = await deleteAluno(_id, token); 
      
      console.log("✅ [DEBUG] AlunosActions.handleDelete deleteAluno RETORNOU:", res);
      
      if (onDelete) {
        console.log("🔄 [DEBUG] AlunosActions.handleDelete CHAMANDO onDelete...");
        onDelete(_id);
        console.log("🎉 [DEBUG] AlunosActions.handleDelete REMOVIDO DO FRONTEND:", _id);
      } else {
        console.warn("⚠️ [DEBUG] AlunosActions.handleDelete onDelete não definido");
      }
      
    } catch (err: any) {
      console.error("💥 [DEBUG] AlunosActions.handleDelete ERRO:", {
        message: err.message || err,
        stack: err.stack,
        _id,
        tokenPresent: !!token
      });
      alert("Erro ao deletar aluno: " + (err.message || "verifique o console"));
    } finally {
      setLoading(false);
      console.log("🏁 [DEBUG] AlunosActions.handleDelete FINALIZADO");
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
