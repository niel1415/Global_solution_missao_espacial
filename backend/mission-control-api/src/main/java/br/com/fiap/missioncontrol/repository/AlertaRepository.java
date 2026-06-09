package br.com.fiap.missioncontrol.repository;

import br.com.fiap.missioncontrol.model.Alerta;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AlertaRepository extends JpaRepository<Alerta, Long> {
}
