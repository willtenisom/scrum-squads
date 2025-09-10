import Form from "@/components/turmas/create-form";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import { cookies } from "next/headers";

export default async function Page() {
  // 🔑 Pega token do cookie
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return (
      <main className="p-6">
        <p>Você precisa estar logado para acessar esta página.</p>
      </main>
    );
  }

  return (
    <main className="p-6">
      <Breadcrumbs
        breadcrumbs={[
          { label: "Turmas", href: "/dashboard/turmas" },
          { label: "Criar Turma", href: "/dashboard/turmas/criar", active: true },
        ]}
      />
      <div className="mt-6">
        {/* Passa token para o form */}
        <Form token={token} />
      </div>
    </main>
  );
}
