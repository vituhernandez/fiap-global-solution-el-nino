package services;
import java.util.ArrayList;
import java.util.List;

import entidades.Regiao;

public class RegiaoService {
    private List<Regiao> regioes = new ArrayList<>();

    public void cadastrar(Regiao regiao) {
        regioes.add(regiao);
        System.out.println("Região cadastrada com sucesso!");
    }

    public void listar() {
        if (regioes.isEmpty()) {
            System.out.println("Nenhuma região cadastrada.");
            return;
        }

        for (Regiao regiao : regioes) {
            regiao.exibirDados();
            System.out.println("----------------------");
        }
    }

    public Regiao buscarPorId(int id) {
        for (Regiao regiao : regioes) {
            if (regiao.getId() == id) {
                return regiao;
            }
        }

        return null;
    }

    public void atualizarRisco(int id, String novoRisco) {
        Regiao regiao = buscarPorId(id);

        if (regiao != null) {
            regiao.setNivelRisco(novoRisco);
            System.out.println("Risco atualizado com sucesso!");
        } else {
            System.out.println("Região não encontrada.");
        }
    }

    public void limpar() {
        regioes.clear();
        System.out.println("Regiões apagadas com sucesso!");
    }
}