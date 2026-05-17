package logros_service.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.*;

import logros_service.repository.ActividadRepository;

@RestController
@RequestMapping("/api/logros")
@CrossOrigin(origins = "http://localhost:4200")
public class LogrosController {

    private final ActividadRepository actividadRepository;

    public LogrosController(ActividadRepository actividadRepository) {
        this.actividadRepository = actividadRepository;
    }

    @GetMapping
    public Map<String, Object> obtenerLogros(
            @RequestParam String firebaseUid,
            @RequestParam String mes,
            @RequestParam(defaultValue = "20") int meta
    ) {
        long realizadas =
            actividadRepository.countByFirebaseUidAndFechaStartingWith(firebaseUid, mes);

        int porcentaje = meta > 0
                ? (int) Math.round((realizadas * 100.0) / meta)
                : 0;

        return Map.of(
                "firebaseUid", firebaseUid,
                "mes", mes,
                "realizadas", realizadas,
                "meta", meta,
                "porcentaje", porcentaje
        );
    }
}