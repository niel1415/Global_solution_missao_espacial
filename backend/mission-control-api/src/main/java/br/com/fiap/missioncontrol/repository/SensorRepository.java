package br.com.fiap.missioncontrol.repository;

import br.com.fiap.missioncontrol.model.Sensor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SensorRepository extends JpaRepository<Sensor, Long> {
}
