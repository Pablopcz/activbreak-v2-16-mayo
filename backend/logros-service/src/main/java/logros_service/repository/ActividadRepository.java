package logros_service.repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import logros_service.model.Actividad;

public interface ActividadRepository
        extends MongoRepository<Actividad, String> {

    long countByFirebaseUidAndFechaStartingWith(
            String firebaseUid,
            String yearMonth
    );
}