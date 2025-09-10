import { getAlunos, getTurmas, getSquads } from "./api";

export interface Aluno {
  id: string;
  nome: string;
  email: string;
  turma_id: string;
  squad_id?: string;
  _id?: string; // opcional, vindo do Mongo
}

export interface Turma {
  id: string;
  _id: string;
  nome: string;
  ano: string;
}

export interface Squad {
  id: string;
  _id: string;
  name: string;
  turma_id?: string;
}

// ========================
// ===== ALUNOS ==========
// ========================
export async function fetchAlunos(query: string, page: number, token: string): Promise<Aluno[]> {
  const allAlunos: Aluno[] = await getAlunos(token);

  const filtered = allAlunos.filter((a: Aluno) =>
    a.nome.toLowerCase().includes(query.toLowerCase()) ||
    a.email.toLowerCase().includes(query.toLowerCase())
  );

  const itemsPerPage = 10;
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  return filtered
    .map((a: Aluno) => ({
      ...a,
      id: a._id || a.id, // ⚡ usa _id como id, fallback para id
      turma_id: a.turma_id || "",
    }))
    .slice(start, end);
}

export async function fetchAlunosPages(query: string, token: string): Promise<number> {
  const allAlunos: Aluno[] = await getAlunos(token);

  const filtered = allAlunos.filter((a: Aluno) =>
    a.nome.toLowerCase().includes(query.toLowerCase()) ||
    a.email.toLowerCase().includes(query.toLowerCase())
  );

  const itemsPerPage = 10;
  return Math.ceil(filtered.length / itemsPerPage);
}

export async function fetchAlunoById(id: string, token: string): Promise<Aluno | null> {
  const allAlunos: Aluno[] = await getAlunos(token);
  const aluno = allAlunos.find((a: Aluno) => a._id === id || a.id === id) || null;
  if (!aluno) return null;
  return {
    ...aluno,
    id: aluno._id || aluno.id,
    turma_id: aluno.turma_id || "",
  };
}

// ========================
// ===== TURMAS ==========
// ========================
export async function fetchTurmas(query: string, page: number, token: string): Promise<Turma[]> {
  const allTurmas: Turma[] = await getTurmas(token);

  const q = (query || "").toLowerCase();
  const filtered: Turma[] = allTurmas.filter((t: Turma) =>
    t.nome.toLowerCase().includes(q) || (t.ano || "").includes(q)
  );

  const itemsPerPage = 10;
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  return filtered
    .map((t: Turma) => ({
      ...t,
      id: t._id,
    }))
    .slice(start, end);
}

export async function fetchTurmasPages(query: string, token: string): Promise<number> {
  const allTurmas: Turma[] = await getTurmas(token);

  const q = (query || "").toLowerCase();
  const filtered: Turma[] = allTurmas.filter((t: Turma) =>
    t.nome.toLowerCase().includes(q) || (t.ano || "").includes(q)
  );

  const itemsPerPage = 10;
  return Math.ceil(filtered.length / itemsPerPage);
}

export async function fetchTurmaById(id: string, token: string): Promise<Turma | null> {
  const allTurmas: Turma[] = await getTurmas(token);
  const turma = allTurmas.find((t: Turma) => t._id === id || t.id === id) || null;
  if (!turma) return null;
  return { ...turma, id: turma._id };
}

// ========================
// ===== SQUADS ==========
// ========================
export async function fetchSquads(query: string, page: number, token: string): Promise<Squad[]> {
  const allSquads: Squad[] = await getSquads(token);

  const q = (query || "").toLowerCase();
  const filtered: Squad[] = allSquads.filter((s: Squad) => s.name.toLowerCase().includes(q));

  const itemsPerPage = 10;
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  return filtered
    .map((s: Squad) => ({
      ...s,
      id: s._id,
      turma_id: s.turma_id || "",
    }))
    .slice(start, end);
}

export async function fetchSquadsPages(query: string, token: string): Promise<number> {
  const allSquads: Squad[] = await getSquads(token);

  const q = (query || "").toLowerCase();
  const filtered: Squad[] = allSquads.filter((s: Squad) => s.name.toLowerCase().includes(q));

  const itemsPerPage = 10;
  return Math.ceil(filtered.length / itemsPerPage);
}

export async function fetchSquadById(id: string, token: string): Promise<Squad | null> {
  const allSquads: Squad[] = await getSquads(token);
  const squad = allSquads.find((s: Squad) => s._id === id || s.id === id) || null;
  if (!squad) return null;
  return { ...squad, id: squad._id, turma_id: squad.turma_id || "" };
}
