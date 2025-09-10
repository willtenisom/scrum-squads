"use client";

import DailyActions from "./dailyActions";

type Daily = {
  id: string;
  turma: string;
  squad?: string;
  aluno: string;
  done: string;
  blocker?: string;
  module?: string;
  section?: string;
  item?: string;
};

export default function DailyTable({ dailies }: { dailies: Daily[] }) {
  return (
    <div className="rounded-md border overflow-hidden">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2 pl-6 pr-3">Turma</th>
            <th className="text-left py-2 px-3">Squad</th>
            <th className="text-left py-2 px-3">Aluno</th>
            <th className="text-left py-2 px-3">O que fez</th>
            <th className="text-left py-2 px-3">Impedimentos</th>
            <th className="text-left py-2 px-3">Módulo</th>
            <th className="text-left py-2 px-3">Seção</th>
            <th className="text-left py-2 px-3">Item</th>
            <th className="text-right py-2 pl-3 pr-6">Ações</th>
          </tr>
        </thead>
        <tbody>
          {dailies.map((d) => (
            <tr key={d.id} className="border-b last:border-none">
              <td className="py-3 pl-6 pr-3">{d.turma}</td>
              <td className="py-3 px-3">{d.squad || "-"}</td>
              <td className="py-3 px-3">{d.aluno}</td>
              <td className="py-3 px-3">{d.done}</td>
              <td className="py-3 px-3">{d.blocker || "-"}</td>
              <td className="py-3 px-3">{d.module || "-"}</td>
              <td className="py-3 px-3">{d.section || "-"}</td>
              <td className="py-3 px-3">{d.item || "-"}</td>
              <td className="py-3 pl-3 pr-6">
                <div className="flex justify-end gap-2">
                  <DailyActions id={d.id} />
                </div>
              </td>
            </tr>
          ))}

          {dailies.length === 0 && (
            <tr>
              <td className="py-6 pl-6 pr-3 text-muted-foreground" colSpan={9}>
                Nenhum registro adicionado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
