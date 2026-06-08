package services;

import entidades.EventoClimatico;
import java.util.ArrayList;
import java.util.List;

public class EventoService {
    private List<EventoClimatico> eventos = new ArrayList<>();

    public void cadastrar(EventoClimatico evento) {
        eventos.add(evento);
        System.out.println("Evento climático cadastrado com sucesso!");
    }

    public void listar() {
        if (eventos.isEmpty()) {
            System.out.println("Nenhum evento climático cadastrado.");
            return;
        }

        for (EventoClimatico evento : eventos) {
            evento.exibirDados();
            System.out.println("----------------------");
        }
    }

    public EventoClimatico buscarPorId(int id) {
        for (EventoClimatico evento : eventos) {
            if (evento.getId() == id) {
                return evento;
            }
        }

        return null;
    }

    public void limpar() {
        eventos.clear();
        System.out.println("Eventos climáticos apagados com sucesso!");
    }
}