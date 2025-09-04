import * as tarefaModel from "../models/tarefaModel";
import * as agendamentoModel from "../models/agendamentoModel";
import * as views from "../views/tarefaViews";

export async function adicionarNovaTarefa(): Promise<void> {
  try {
    const { titulo, descricao, dataLimite } = await views.coletarDadosNovaTarefa();
    const tarefa = await tarefaModel.criarTarefa({ titulo, descricao });
    await agendamentoModel.adicionarAgendamento(tarefa.id, dataLimite);
    views.exibirMensagem(`Tarefa criada com ID ${tarefa.id}`);
  } catch (err: any) {
    views.exibirErro(err);
  } finally {
    await views.aguardarEnter();
  }
}

export async function listarTodasTarefas(): Promise<void> {
  try {
    await agendamentoModel.atualizarStatusAgendamento();
    const tarefas = await tarefaModel.buscarTodasTarefas();
    views.mostrarTarefas(tarefas);
  } catch (err: any) {
    views.exibirErro(err);
  } finally {
    await views.aguardarEnter();
  }
}

export async function completarTarefa(): Promise<void> {
  try {
    const id = await views.pedirIdTarefa();
    await tarefaModel.atualizarTarefa(id, { isCompleta: true });
    await agendamentoModel.atualizarStatusAgendamento();
    views.exibirMensagem("Tarefa marcada como completa.");
  } catch (err: any) {
    views.exibirErro(err);
  } finally {
    await views.aguardarEnter();
  }
}

export async function removerTarefa(): Promise<void> {
  try {
    const id = await views.pedirIdTarefa();
    await tarefaModel.deletarTarefa(id);
    views.exibirMensagem("Tarefa removida com sucesso.");
  } catch (err: any) {
    views.exibirErro(err);
  } finally {
    await views.aguardarEnter();
  }
}
