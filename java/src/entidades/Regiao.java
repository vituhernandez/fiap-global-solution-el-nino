package entidades;
public class Regiao {
    private int id;
    private String nome;
    private String pais;
    private String nivelRisco;

    public Regiao(int id, String nome, String pais, String nivelRisco) {
        this.id = id;
        this.nome = nome;
        this.pais = pais;
        this.nivelRisco = nivelRisco;
    }

    public int getId() {
        return id;
    }

    public String getNome() {
        return nome;
    }

    public String getPais() {
        return pais;
    }

    public String getNivelRisco() {
        return nivelRisco;
    }

    public void setNivelRisco(String nivelRisco) {
        this.nivelRisco = nivelRisco;
    }

    public void exibirDados() {
        System.out.println("ID: " + id);
        System.out.println("Nome: " + nome);
        System.out.println("País: " + pais);
        System.out.println("Nível de risco: " + nivelRisco);
    }
}