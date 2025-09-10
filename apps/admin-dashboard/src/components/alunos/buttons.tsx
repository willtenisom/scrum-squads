import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PencilIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";

// Botão para criar aluno
export function CreateAluno() {
  return (
    <Link href="/dashboard/alunos/criar">
      <Button className="flex items-center gap-2">
        <PlusIcon className="h-4 w-4" />
        Adicionar Aluno
      </Button>
    </Link>
  );
}

// Botão ou item de menu para editar aluno
export function UpdateAluno({
  _id,
  isMenu = false,
}: {
  _id: string;  // ⚡ usa _id do Mongo
  isMenu?: boolean;
}) {
  if (isMenu) {
    // Item dentro do menu dropdown
    return (
      <button
        type="button"
        className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        onClick={() => window.location.href = `/dashboard/alunos/${_id}/editar`}
      >
        <PencilIcon className="mr-3 h-4 w-4 text-gray-400" />
        Editar
      </button>
    );
  }

  // Botão inline
  return (
    <Link href={`/dashboard/alunos/${_id}/editar`}>
      <Button variant="outline" size="sm" className="flex items-center gap-1">
        <PencilIcon className="h-4 w-4" />
        Editar
      </Button>
    </Link>
  );
}

// Botão ou item de menu para deletar aluno
export function DeleteAluno({
  _id,
  isMenu = false,
  onDelete,
}: {
  _id: string;  // ⚡ usa _id do Mongo
  isMenu?: boolean;
  onDelete?: (_id: string) => void;
}) {
  const handleDelete = () => {
    if (onDelete) onDelete(_id);
  };

  if (isMenu) {
    // Item dentro do menu dropdown
    return (
      <button
        type="button"
        onClick={handleDelete}
        className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-100"
      >
        <TrashIcon className="mr-3 h-4 w-4" />
        Excluir
      </button>
    );
  }

  // Botão inline
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={handleDelete}
      className="flex items-center gap-1 text-red-600"
    >
      <TrashIcon className="h-4 w-4" />
      Excluir
    </Button>
  );
}
