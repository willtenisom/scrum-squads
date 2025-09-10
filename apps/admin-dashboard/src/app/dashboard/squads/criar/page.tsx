import CreateSquadForm from "@/components/squads/create-form";
import { cookies } from "next/headers";

export default async function Page() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return <p>Você precisa estar logado para acessar esta página.</p>;
  }

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Criar Squad</h1>
      <CreateSquadForm token={token} />
    </main>
  );
}
