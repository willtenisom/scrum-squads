import { Aluno } from "@/lib/alunos";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "/api";

/* ================================
   FETCH UNIVERSAL
================================= */
export const fetchUniversal = async (
  url: string,
  token?: string,
  options: RequestInit = {}
) => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE_URL}${url}`, { ...options, headers });

  if (!res.ok) {
    let errorMessage = `Falha na requisição: ${res.statusText}`;
    try {
      const error = await res.json();
      errorMessage = error.message || errorMessage;
    } catch {}
    console.error("[DEBUG] fetchUniversal erro:", url, options, errorMessage);
    throw new Error(errorMessage);
  }

  return res.json();
};

/* ================================
   VALIDAÇÃO DE ID
================================= */
const validateId = (id: string) => {
  if (!id || !/^[0-9a-fA-F]{24}$/.test(id)) {
    console.error("[DEBUG] ID inválido recebido:", id);
    throw new Error("ID inválido");
  }
};

/* ================================
   AUTENTICAÇÃO
================================= */
export const login = (data: { email: string; password: string }) =>
  fetchUniversal("/auth/login", undefined, { method: "POST", body: JSON.stringify(data) });

export const registerUser = (data: { nome: string; email: string; password: string }) =>
  fetchUniversal("/auth/register", undefined, { method: "POST", body: JSON.stringify(data) });

export const registerAdmin = (data: { nome: string; email: string; password: string }) =>
  fetchUniversal("/auth/register-admin", undefined, { method: "POST", body: JSON.stringify(data) });

/* ================================
   ALUNOS
================================= */
export const getAlunos = async (token: string): Promise<Aluno[]> => {
  return fetchUniversal("/alunos", token);
};

export const getAlunoById = async (_id: string, token: string): Promise<Aluno> => {
  validateId(_id);
  return fetchUniversal(`/alunos/${_id}`, token);
};

export const createAluno = (data: Partial<Aluno>, token: string) =>
  fetchUniversal("/alunos", token, { method: "POST", body: JSON.stringify(data) });

export const updateAluno = (_id: string, data: Partial<Aluno>, token: string) => {
  validateId(_id);
  return fetchUniversal(`/alunos/${_id}`, token, { method: "PUT", body: JSON.stringify(data) });
};

export const deleteAluno = (_id: string, token: string) => {
  validateId(_id);
  return fetchUniversal(`/alunos/${_id}`, token, { method: "DELETE" });
};

/* ================================
   TURMAS
================================= */
export const getTurmas = async (token: string) => fetchUniversal("/turmas", token);

export const getTurmaById = async (id: string, token: string) => {
  validateId(id);
  return fetchUniversal(`/turmas/${id}`, token);
};

export const createTurma = (data: any, token: string) =>
  fetchUniversal("/turmas", token, { method: "POST", body: JSON.stringify(data) });

export const updateTurma = (id: string, data: any, token: string) => {
  validateId(id);
  return fetchUniversal(`/turmas/${id}`, token, { method: "PUT", body: JSON.stringify(data) });
};

export const deleteTurma = (id: string, token: string) => {
  validateId(id);
  return fetchUniversal(`/turmas/${id}`, token, { method: "DELETE" });
};

export const addAlunoToTurma = (turmaId: string, alunoId: string, token: string) => {
  validateId(turmaId);
  validateId(alunoId);
  return fetchUniversal(`/turmas/${turmaId}/alunos/${alunoId}`, token, { method: "POST" });
};

export const getAlunosDaTurma = async (turmaId: string, token: string) => {
  validateId(turmaId);
  return fetchUniversal(`/turmas/${turmaId}/alunos`, token);
};

/* ================================
   SQUADS
================================= */
export const getSquads = async (token: string) => fetchUniversal("/squads", token);

export const getSquadById = async (id: string, token: string) => {
  validateId(id);
  return fetchUniversal(`/squads/${id}`, token);
};

export const createSquad = (data: any, token: string) =>
  fetchUniversal("/squads", token, { method: "POST", body: JSON.stringify(data) });

export const updateSquad = (id: string, data: any, token: string) => {
  validateId(id);
  return fetchUniversal(`/squads/${id}`, token, { method: "PUT", body: JSON.stringify(data) });
};

export const deleteSquad = (id: string, token: string) => {
  validateId(id);
  return fetchUniversal(`/squads/${id}`, token, { method: "DELETE" });
};
