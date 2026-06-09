package br.com.fiap.missioncontrol.controller;

import br.com.fiap.missioncontrol.model.Sensor;
import br.com.fiap.missioncontrol.repository.SensorRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/sensores")
public class SensorController {

    private final SensorRepository sensorRepository;

    public SensorController(SensorRepository sensorRepository) {
        this.sensorRepository = sensorRepository;
    }

    @GetMapping
    public List<Sensor> listar() {
        return sensorRepository.findAll();
    }

    @PostMapping
    public Sensor cadastrar(@RequestBody Sensor sensor) {
        return sensorRepository.save(sensor);
    }
}
