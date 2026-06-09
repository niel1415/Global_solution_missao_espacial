package br.com.fiap.missioncontrol.repository;

import br.com.fiap.missioncontrol.model.ModuloComputacional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ModuloRepository extends JpaRepository<ModuloComputacional, Long> {
}
