package br.com.fiap.missioncontrol.controller;

import br.com.fiap.missioncontrol.model.ModuloComputacional;
import br.com.fiap.missioncontrol.repository.ModuloRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/modulos")
public class ModuloController {

    private final ModuloRepository moduloRepository;

    public ModuloController(ModuloRepository moduloRepository) {
        this.moduloRepository = moduloRepository;
    }

    @GetMapping
    public List<ModuloComputacional> listar() {
        return moduloRepository.findAll();
    }

    @PostMapping
    public ModuloComputacional cadastrar(@RequestBody ModuloComputacional moduloComputacional) {
        return moduloRepository.save(moduloComputacional);
    }
}
