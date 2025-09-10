export interface Aluno {
  id: string;       // obrigatório para frontend
  _id: string;      // MongoDB ID, obrigatório
  nome: string;
  email: string;
  turma_id: string;
  squad_id?: string;
}
