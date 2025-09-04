import { prisma } from "../db";
import { Agendamento } from "@prisma/client";

export async function adicionarAgendamento(tarefaId: string, dataLimite: Date): Promise<Agendamento> {
  return prisma.agendamento.create({
    data: { tarefaId, dataLimite }
  });
}

export async function atualizarStatusAgendamento(): Promise<void> {
  const now = new Date();

  await prisma.agendamento.updateMany({
    where: {
      dataLimite: { lt: now },
      tarefa: { isCompleta: false }
    },
    data: { isAtrasado: true }
  });

  await prisma.agendamento.updateMany({
    where: {
      OR: [{ dataLimite: { gte: now } }, { tarefa: { isCompleta: true } }]
    },
    data: { isAtrasado: false }
  });
}
