package actividad_service;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/actividad")
@CrossOrigin(origins = "*")
public class ActividadController {

    private final ActividadRepository repository;

    public ActividadController(ActividadRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Actividad> obtenerActividad(@RequestParam String firebaseUid) {
        return repository.findByFirebaseUid(firebaseUid);
    }

    @PostMapping
    public Actividad guardarActividad(@RequestBody Actividad actividad) {
        return repository.save(actividad);
    }
}