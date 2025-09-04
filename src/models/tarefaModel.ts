import { prisma } from "../db";
import { Tarefa } from "@prisma/client";

export async function criarTarefa(dadosTarefa: { titulo: string; descricao?: string | null }): Promise<Tarefa> {
  return prisma.tarefa.create({ data: dadosTarefa });
}

export async function buscarTodasTarefas(): Promise<(Tarefa & { agendamento: any | null })[]> {
  return prisma.tarefa.findMany({
    include: { agendamento: true },
    orderBy: { dataCriacao: "desc" }
  });
}

export async function atualizarTarefa(id: string, dados: Partial<Tarefa>): Promise<Tarefa> {
  return prisma.tarefa.update({ where: { id }, data: dados });
}

export async function deletarTarefa(id: string): Promise<Tarefa> {
  return prisma.tarefa.delete({ where: { id } });
}
