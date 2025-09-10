import CreateForm from "@/components/alunos/create-form";
import { getTurmas, getSquads } from "@/lib/api";
import { cookies } from "next/headers";

export default async function Page() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return <p>Você precisa estar logado para acessar esta página.</p>;

  let turmas = [];
  let squads = [];

  try {
    turmas = await getTurmas(token); 
    squads = await getSquads(token); 
  } catch (err) {
    console.error(err);
  }

  return (
    <div>
      <h1>Adicionar Aluno</h1>
      <CreateForm turmas={turmas} squads={squads} token={token} />
    </div>
  );
}
