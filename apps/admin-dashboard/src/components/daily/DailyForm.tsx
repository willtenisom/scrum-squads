"use client";

import { useState } from "react";

type Aluno = {
  id: string;
  nome: string;
  turma_id: string;
  squad_id?: string;
};

type Squad = {
  id: string;
  nome: string;
  turma_id?: string;
};

type Turma = {
  id: string;
  nome: string;
};

type Props = {
  turmas: Turma[];
  squads: Squad[];
  alunos: Aluno[];
};

export default function DailyForm({ turmas, squads, alunos }: Props) {
  const [turmaId, setTurmaId] = useState<string>("");
  const [squadId, setSquadId] = useState<string>("");
  const [membroId, setMembroId] = useState<string>("");
  const [tarefas, setTarefas] = useState<string>("");
  const [bloqueio, setBloqueio] = useState<string>("");
  const [modulo, setModulo] = useState<string>("");
  const [secao, setSecao] = useState<string>("");
  const [item, setItem] = useState<string>("");
  const [registros, setRegistros] = useState<any[]>([]);
  const [squadLocked, setSquadLocked] = useState(false);

  // Squads filtrados pela turma
  const squadsFiltrados = turmaId
    ? squads.filter((s) => s.turma_id === turmaId)
    : [];

  // Alunos filtrados por turma e squad (opcional)
  const alunosFiltrados = turmaId
    ? alunos
        .filter((a) => a.turma_id === turmaId)
        .filter((a) => !squadId || a.squad_id === squadId)
        .sort((a, b) => a.nome.localeCompare(b.nome))
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!turmaId || !membroId) {
      alert("Selecione turma e aluno!");
      return;
    }

    if (!squadLocked && squadId) setSquadLocked(true);

    const membro = alunos.find((a) => a.id === membroId);

    const novoRegistro = {
      turmaId,
      squadId,
      membroId,
      membroNome: membro?.nome,
      tarefas,
      bloqueio: bloqueio || null,
      modulo: modulo || null,
      secao: secao || null,
      item: item || null,
    };

    setRegistros((prev) => [...prev, novoRegistro]);

    // Reset campos, mantém turma/squad se travado
    setMembroId("");
    setTarefas("");
    setBloqueio("");
    setModulo("");
    setSecao("");
    setItem("");
  };

  const handleExport = () => {
    if (!turmaId) {
      alert("Selecione uma turma primeiro!");
      return;
    }

    alert("Todos os registros preenchidos! 🎉 (chamar API para gerar/enviar PDF)");
  };

  return (
    <div className="p-4 space-y-4">
      <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-3">
        {/* Turma */}
        <div>
          <label className="block text-sm font-medium">Turma</label>
          <select
            className="w-full border rounded p-2"
            value={turmaId}
            onChange={(e) => {
              setTurmaId(e.target.value);
              setSquadId("");
              setMembroId("");
              setSquadLocked(false);
            }}
          >
            <option value="">Selecione...</option>
            {turmas.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nome}
              </option>
            ))}
          </select>
        </div>

        {/* Squad */}
        {turmaId && (
          <div>
            <label className="block text-sm font-medium">Squad (opcional)</label>
            <select
              className="w-full border rounded p-2"
              value={squadId}
              disabled={squadLocked}
              onChange={(e) => setSquadId(e.target.value)}
            >
              <option value="">Todos</option>
              {squadsFiltrados.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.nome}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Aluno */}
        {turmaId && (
          <div>
            <label className="block text-sm font-medium">Aluno</label>
            <select
              className="w-full border rounded p-2"
              value={membroId}
              onChange={(e) => setMembroId(e.target.value)}
            >
              <option value="">Selecione...</option>
              {alunosFiltrados.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.nome}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Tarefas */}
        {turmaId && (
          <div className="sm:col-span-3">
            <label className="block text-sm font-medium">O que fez hoje?</label>
            <input
              className="w-full border rounded p-2"
              type="text"
              value={tarefas}
              onChange={(e) => setTarefas(e.target.value)}
            />
          </div>
        )}

        {/* Bloqueio */}
        {turmaId && (
          <div className="sm:col-span-3">
            <label className="block text-sm font-medium">Impedimentos</label>
            <input
              className="w-full border rounded p-2"
              type="text"
              value={bloqueio}
              onChange={(e) => setBloqueio(e.target.value)}
            />
          </div>
        )}

        {/* Módulo */}
        {turmaId && (
          <div>
            <label className="block text-sm font-medium">Módulo</label>
            <input
              className="w-full border rounded p-2"
              type="text"
              value={modulo}
              onChange={(e) => setModulo(e.target.value)}
            />
          </div>
        )}

        {/* Seção */}
        {turmaId && (
          <div>
            <label className="block text-sm font-medium">Seção</label>
            <input
              className="w-full border rounded p-2"
              type="number"
              value={secao}
              onChange={(e) => setSecao(e.target.value)}
            />
          </div>
        )}

        {/* Item */}
        {turmaId && (
          <div>
            <label className="block text-sm font-medium">Item</label>
            <input
              className="w-full border rounded p-2"
              type="number"
              value={item}
              onChange={(e) => setItem(e.target.value)}
            />
          </div>
        )}

        {turmaId && (
          <button
            type="submit"
            className="sm:col-span-3 bg-blue-600 text-white px-4 py-2 rounded"
          >
            + Adicionar Registro
          </button>
        )}
      </form>

      {/* Lista de registros */}
      <div className="space-y-2 mt-4">
        {registros.map((r, idx) => (
          <div key={idx} className="border rounded p-2">
            <div className="font-semibold">{r.membroNome}</div>
            <div>
              ✅ Feito: {r.tarefas}{" "}
              {r.modulo ? `- Módulo ${r.modulo}` : ""}
              {r.secao ? ` / Seção ${r.secao}` : ""}
              {r.item ? ` / Item ${r.item}` : ""}
            </div>
            <div>
              {r.bloqueio ? `🚧 Impedimento: ${r.bloqueio}` : "✔️ Sem bloqueios"}
            </div>
          </div>
        ))}
      </div>

      {turmaId && (
        <button
          onClick={handleExport}
          className="w-full bg-green-600 text-white px-4 py-2 rounded mt-4"
        >
          Exportar PDF e Enviar
        </button>
      )}
    </div>
  );
}
