package entidades;
public class Satelite {
    private int id;
    private String nome;
    private String tipoMonitoramento;

    public Satelite(int id, String nome, String tipoMonitoramento) {
        this.id = id;
        this.nome = nome;
        this.tipoMonitoramento = tipoMonitoramento;
    }

    public int getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public String getTipoMonitoramento() {
        return tipoMonitoramento;
    }

    public void exibirDados() {
        System.out.println("ID: " + id);
        System.out.println("Nome: " + nome);
        System.out.println("Tipo de monitoramento: " + tipoMonitoramento);
    }
    
}