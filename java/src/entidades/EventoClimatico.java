package entidades;
public class EventoClimatico {
    private int id;
    private String tipo;
    private String intensidade;
    private String dataPrevista;
    private int idRegiao;
    private int idSatelite;

    public EventoClimatico(int id, String tipo, String intensidade, String dataPrevista, int idRegiao, int idSatelite) {
        this.id = id;
        this.tipo = tipo;
        this.intensidade = intensidade;
        this.dataPrevista = dataPrevista;
        this.idRegiao = idRegiao;
        this.idSatelite = idSatelite;
    }

    public int getId() {
        return id;
    }

    public String getTipo() {
        return tipo;
    }

    public String getIntensidade() {
        return intensidade;
    }

    public String getDataPrevista() {
        return dataPrevista;
    }

    public int getIdRegiao() {
        return idRegiao;
    }

    public int getIdSatelite() {
        return idSatelite;
    }

    public void exibirDados() {
        System.out.println("ID: " + id);
        System.out.println("Tipo: " + tipo);
        System.out.println("Intensidade: " + intensidade);
        System.out.println("Data prevista: " + dataPrevista);
        System.out.println("ID da região: " + idRegiao);
        System.out.println("ID do satélite: " + idSatelite);
    }
}