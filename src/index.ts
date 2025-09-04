import { disconnect } from "./db";
import * as controller from "./controllers/tarefaController";
import * as views from "./views/tarefaViews";

async function main() {
  while (true) {
    const opcao = await views.mostrarMenu();
    switch (opcao) {
      case "1":
        await controller.adicionarNovaTarefa();
        break;
      case "2":
        await controller.listarTodasTarefas();
        break;
      case "3":
        await controller.completarTarefa();
        break;
      case "4":
        await controller.removerTarefa();
        break;
      case "5":
        views.exibirMensagem("Até mais!");
        await views.fechar();
        await disconnect();
        process.exit(0);
        break;
      default:
        views.exibirMensagem("Opção inválida.");
        await views.aguardarEnter();
    }
  }
}

process.on("SIGINT", async () => {
  await disconnect();
  process.exit(0);
});
process.on("SIGTERM", async () => {
  await disconnect();
  process.exit(0);
});

main().catch(async (err) => {
  console.error(err);
  await disconnect();
  process.exit(1);
});
