package services;
import java.util.ArrayList;
import java.util.List;

import entidades.Alerta;

public class AlertaService {
    private List<Alerta> alertas = new ArrayList<>();

    public void gerarAlerta(Alerta alerta) {
        alertas.add(alerta);
        System.out.println("Alerta gerado com sucesso!");
    }

    public void listar() {
        if (alertas.isEmpty()) {
            System.out.println("Nenhum alerta cadastrado.");
            return;
        }

        for (Alerta alerta : alertas) {
            alerta.exibirDados();
            System.out.println("----------------------");
        }
    }

    public Alerta buscarPorId(int id) {
        for (Alerta alerta : alertas) {
            if (alerta.getId() == id) {
                return alerta;
            }
        }

        return null;
    }
    public void limpar() {
    alertas.clear();
    System.out.println("Alertas apagados com sucesso!");
}
}
