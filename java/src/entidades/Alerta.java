package entidades;
public class Alerta {
    private int id;
    private String mensagem;
    private String prioridade;
    private int idEvento;

    public Alerta(int id, String mensagem, String prioridade, int idEvento) {
        this.id = id;
        this.mensagem = mensagem;
        this.prioridade = prioridade;
        this.idEvento = idEvento;
    }

    public int getId() {
        return id;
    }

    public String getMensagem() {
        return mensagem;
    }

    public String getPrioridade() {
        return prioridade;
    }

    public int getIdEvento() {
        return idEvento;
    }

    public void exibirDados() {
        System.out.println("ID: " + id);
        System.out.println("Mensagem: " + mensagem);
        System.out.println("Prioridade: " + prioridade);
        System.out.println("ID do evento: " + idEvento);
    }
}