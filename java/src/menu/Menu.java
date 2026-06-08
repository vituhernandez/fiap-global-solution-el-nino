package menu;

import java.util.Scanner;

import entidades.Alerta;
import entidades.EventoClimatico;
import entidades.Regiao;
import entidades.Satelite;

import services.AlertaService;
import services.EventoService;
import services.RegiaoService;
import services.SateliteService;

public class Menu {
    private Scanner scanner = new Scanner(System.in);

    private RegiaoService regiaoService = new RegiaoService();
    private SateliteService sateliteService = new SateliteService();
    private EventoService eventoService = new EventoService();
    private AlertaService alertaService = new AlertaService();

    public void exibirMenu() {
        int opcao;

        do {
            System.out.println("\n===== SISTEMA DE MONITORAMENTO CLIMÁTICO =====");
            System.out.println("1 - Cadastrar região");
            System.out.println("2 - Listar regiões");
            System.out.println("3 - Cadastrar satélite");
            System.out.println("4 - Listar satélites");
            System.out.println("5 - Cadastrar evento climático");
            System.out.println("6 - Listar eventos climáticos");
            System.out.println("7 - Gerar alerta");
            System.out.println("8 - Consultar alertas");
            System.out.println("9 - Atualizar risco da região");
            System.out.println("10 - Limpar todos os dados");
            System.out.println("0 - Sair");
            System.out.print("Escolha uma opção: ");

            opcao = scanner.nextInt();
            scanner.nextLine();

            switch (opcao) {
                case 1:
                    cadastrarRegiao();
                    break;

                case 2:
                    regiaoService.listar();
                    break;

                case 3:
                    cadastrarSatelite();
                    break;

                case 4:
                    sateliteService.listar();
                    break;

                case 5:
                    cadastrarEvento();
                    break;

                case 6:
                    eventoService.listar();
                    break;

                case 7:
                    gerarAlerta();
                    break;

                case 8:
                    alertaService.listar();
                    break;

                case 9:
                    atualizarRisco();
                    break;

                case 10:
                    limparTodosDados();
                    break;

                case 0:
                    System.out.println("Sistema encerrado.");
                    break;

                default:
                    System.out.println("Opção inválida.");
            }

        } while (opcao != 0);
    }

    private void cadastrarRegiao() {
        System.out.print("ID da região: ");
        int id = scanner.nextInt();
        scanner.nextLine();

        System.out.print("Nome da região: ");
        String nome = scanner.nextLine();

        System.out.print("País: ");
        String pais = scanner.nextLine();

        System.out.print("Nível de risco: ");
        String nivelRisco = scanner.nextLine();

        Regiao regiao = new Regiao(id, nome, pais, nivelRisco);
        regiaoService.cadastrar(regiao);
    }

    private void cadastrarSatelite() {
        System.out.print("ID do satélite: ");
        int id = scanner.nextInt();
        scanner.nextLine();

        System.out.print("Nome do satélite: ");
        String nome = scanner.nextLine();

        System.out.print("Tipo de monitoramento: ");
        String tipoMonitoramento = scanner.nextLine();

        Satelite satelite = new Satelite(id, nome, tipoMonitoramento);
        sateliteService.cadastrar(satelite);
    }

    private void cadastrarEvento() {
        System.out.print("ID do evento: ");
        int id = scanner.nextInt();
        scanner.nextLine();

        System.out.print("Tipo do evento climático: ");
        String tipo = scanner.nextLine();

        System.out.print("Intensidade: ");
        String intensidade = scanner.nextLine();

        System.out.print("Data prevista: ");
        String dataPrevista = scanner.nextLine();

        System.out.print("ID da região relacionada: ");
        int idRegiao = scanner.nextInt();

        System.out.print("ID do satélite relacionado: ");
        int idSatelite = scanner.nextInt();
        scanner.nextLine();

        EventoClimatico evento = new EventoClimatico(
                id,
                tipo,
                intensidade,
                dataPrevista,
                idRegiao,
                idSatelite
        );

        eventoService.cadastrar(evento);
    }

    private void gerarAlerta() {
        System.out.print("ID do alerta: ");
        int id = scanner.nextInt();
        scanner.nextLine();

        System.out.print("Mensagem do alerta: ");
        String mensagem = scanner.nextLine();

        System.out.print("Prioridade do alerta: ");
        String prioridade = scanner.nextLine();

        System.out.print("ID do evento relacionado: ");
        int idEvento = scanner.nextInt();
        scanner.nextLine();

        Alerta alerta = new Alerta(id, mensagem, prioridade, idEvento);
        alertaService.gerarAlerta(alerta);
    }

    private void atualizarRisco() {
        System.out.print("ID da região: ");
        int id = scanner.nextInt();
        scanner.nextLine();

        System.out.print("Novo nível de risco: ");
        String novoRisco = scanner.nextLine();

        regiaoService.atualizarRisco(id, novoRisco);
    }

    private void limparTodosDados() {
        regiaoService.limpar();
        sateliteService.limpar();
        eventoService.limpar();
        alertaService.limpar();

        System.out.println("Todos os dados foram apagados.");
    }
}