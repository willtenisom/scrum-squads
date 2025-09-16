export interface Aluno {
  id: string;       // obrigatório para frontend
  _id: string;      // MongoDB ID, obrigatório
  nome: string;
  email: string;
  turma_id: string;  // Change from 'turma' to 'turma_id'
  squad_id?: string; // Change from 'squad' to 'squad_id'
}