package services;
import java.util.ArrayList;
import java.util.List;

import entidades.Satelite;

public class SateliteService {
    private List<Satelite> satelites = new ArrayList<>();

    public void cadastrar(Satelite satelite) {
        satelites.add(satelite);
        System.out.println("Satélite cadastrado com sucesso!");
    }

    public void listar() {
        if (satelites.isEmpty()) {
            System.out.println("Nenhum satélite cadastrado.");
            return;
        }

        for (Satelite satelite : satelites) {
            satelite.exibirDados();
            System.out.println("----------------------");
        }
    }

    public Satelite buscarPorId(int id) {
        for (Satelite satelite : satelites) {
            if (satelite.getId() == id) {
                return satelite;
            }
        }

        return null;
    }
    public void limpar() {
    satelites.clear();
    System.out.println("Satélites apagados com sucesso!");
}
}