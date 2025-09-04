import readline from "readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

export function exibirMensagem(msg: string): void {
  console.log(`\n✅ ${msg}`);
}

export function exibirErro(err: any): void {
  const msg = err?.message || String(err);
  console.error(`\n❌ Erro: ${msg}`);
}

export async function mostrarMenu(): Promise<string> {
  console.log(`
============================
  GERENCIADOR DE TAREFAS
============================
[1] Criar nova tarefa
[2] Ver todas as tarefas
[3] Completar tarefa
[4] Remover tarefa
[5] Sair
`);
  const resposta = await rl.question("Escolha uma opção: ");
  return String(resposta).trim();
}

export async function coletarDadosNovaTarefa(): Promise<{ titulo: string; descricao: string | null; dataLimite: Date }> {
  console.log("\n-- Nova Tarefa --");
  const titulo = (await rl.question("Título: ")).trim();
  const descricao = (await rl.question("Descrição (opcional): ")).trim();

  let dataLimite: Date;
  while (true) {
    const prazoStr = (await rl.question("Prazo (formato AAAA-MM-DD HH:MM): ")).trim();
    const candidato = prazoStr.includes("T") ? prazoStr : prazoStr.replace(" ", "T");
    const d = new Date(candidato);
    if (!isNaN(d.getTime())) {
      dataLimite = d;
      break;
    }
    console.log("Formato inválido. Exemplo: 2025-09-04 18:30");
  }

  return { titulo, descricao: descricao || null, dataLimite };
}

export async function pedirIdTarefa(): Promise<string> {
  const id = (await rl.question("\nID da tarefa: ")).trim();
  return id;
}

function formatarStatus(tarefa: any): string {
  if (tarefa.isCompleta) return "✅ Completa";
  if (tarefa.agendamento?.isAtrasado) return "⏰ Atrasada";
  return "⏳ Pendente";
}

export function mostrarTarefas(tarefas: any[]): void {
  console.log("\n-- Lista de Tarefas --");
  if (!tarefas.length) {
    console.log("Nenhuma tarefa cadastrada.");
    return;
  }
  console.log(["ID", "Título", "Criada em", "Prazo", "Status"].join(" | "));
  console.log("-".repeat(90));

  for (const t of tarefas) {
    const criado = new Date(t.dataCriacao).toLocaleString("pt-BR");
    const prazo = t.agendamento?.dataLimite
      ? new Date(t.agendamento.dataLimite).toLocaleString("pt-BR")
      : "-";
    const status = formatarStatus(t);

    console.log([t.id, t.titulo, criado, prazo, status].join(" | "));
    if (t.descricao) {
      console.log("   📝", t.descricao);
    }
  }
}

export async function aguardarEnter(): Promise<void> {
  await rl.question("\nPressione ENTER para continuar...");
}

export async function fechar(): Promise<void> {
  await rl.close();
}
