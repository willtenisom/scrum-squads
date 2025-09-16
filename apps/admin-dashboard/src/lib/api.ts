import { Aluno } from "@/lib/alunos";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "/api";

// Log da configuração da API
console.log("🔧 [DEBUG] API CONFIGURAÇÃO:", {
  API_BASE_URL,
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
  NODE_ENV: process.env.NODE_ENV
});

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

  const fullUrl = `${API_BASE_URL}${url}`;
  
  console.log("🔍 [DEBUG] fetchUniversal INICIANDO:", {
    url: fullUrl,
    method: options.method || "GET",
    hasToken: !!token,
    tokenLength: token?.length || 0,
    headers: Object.keys(headers),
    body: options.body ? "presente" : "ausente"
  });

  try {
    const res = await fetch(fullUrl, { ...options, headers });

    console.log("📡 [DEBUG] fetchUniversal RESPONSE:", {
      status: res.status,
      statusText: res.statusText,
      ok: res.ok,
      url: res.url,
      headers: Object.fromEntries(res.headers.entries())
    });

    if (!res.ok) {
      let errorMessage = `Falha na requisição: ${res.statusText}`;
      let errorDetails = null;
      
      try {
        const error = await res.json();
        errorMessage = error.message || errorMessage;
        errorDetails = error;
        console.error("❌ [DEBUG] fetchUniversal ERROR RESPONSE:", error);
      } catch (parseError) {
        console.error("❌ [DEBUG] fetchUniversal ERROR PARSING:", parseError);
      }
      
      console.error("💥 [DEBUG] fetchUniversal ERRO FINAL:", {
        url: fullUrl,
        method: options.method,
        status: res.status,
        statusText: res.statusText,
        errorMessage,
        errorDetails
      });
      
      throw new Error(errorMessage);
    }

    const result = await res.json();
    console.log("✅ [DEBUG] fetchUniversal SUCESSO:", result);
    return result;
    
  } catch (error) {
    console.error("🚨 [DEBUG] fetchUniversal EXCEPTION:", {
      url: fullUrl,
      method: options.method,
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined
    });
    throw error;
  }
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

export const deleteAluno = async (_id: string, token: string) => {
  console.log("🗑️ [DEBUG] deleteAluno INICIANDO:", {
    _id,
    tokenPresent: !!token,
    tokenLength: token?.length || 0,
    tokenStart: token?.substring(0, 20) + "...",
    apiBaseUrl: API_BASE_URL
  });

  try {
    validateId(_id);
    console.log("✅ [DEBUG] deleteAluno ID válido:", _id);
  } catch (error) {
    console.error("❌ [DEBUG] deleteAluno ID inválido:", { _id, error });
    throw error;
  }

  const url = `/alunos/${_id}`;
  const options = { method: "DELETE" };
  
  console.log("🚀 [DEBUG] deleteAluno FAZENDO REQUISIÇÃO:", {
    url,
    fullUrl: `${API_BASE_URL}${url}`,
    method: "DELETE",
    hasToken: !!token
  });

  try {
    const result = await fetchUniversal(url, token, options);
    console.log("🎉 [DEBUG] deleteAluno SUCESSO:", result);
    return result;
  } catch (error) {
    console.error("💥 [DEBUG] deleteAluno ERRO:", {
      _id,
      url,
      fullUrl: `${API_BASE_URL}${url}`,
      error: error instanceof Error ? error.message : error,
      stack: error instanceof Error ? error.stack : undefined
    });
    throw error;
  }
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
