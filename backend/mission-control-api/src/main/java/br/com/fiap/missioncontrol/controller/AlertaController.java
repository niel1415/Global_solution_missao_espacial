package br.com.fiap.missioncontrol.controller;

import br.com.fiap.missioncontrol.model.Alerta;
import br.com.fiap.missioncontrol.repository.AlertaRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/alertas")
public class AlertaController {

    private final AlertaRepository alertaRepository;

    public AlertaController(AlertaRepository alertaRepository) {
        this.alertaRepository = alertaRepository;
    }

    @GetMapping
    public List<Alerta> listar() {
        return alertaRepository.findAll();
    }

    @PostMapping
    public Alerta cadastrar(@RequestBody Alerta alerta) {
        return alertaRepository.save(alerta);
    }
}
