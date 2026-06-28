import './styles.css';
import { useEffect, useState } from "react";
import { httpGet } from "../../services/httpClient";

type HealthStatus = 'healthy' | 'unhealthy' | 'unknown' | 'loading';

type HealthResponse = {
  status: HealthStatus;
  message: string;
  version: string;
  environment: string;
};

export default function Healthbar() {
  const [status, setStatus] = useState<HealthStatus>('healthy');
  const [message, setMessage] = useState<string>('');

  async function checkHealth() {
    try {
      setStatus('loading');

      const response = await httpGet<HealthResponse>('/v1/health');

      // Respuesta del backend para health check:
      // console.log('Health check response:', response);

      setStatus('healthy');
      setMessage(response.message);;
    } catch(e) {
      console.log('Health check failed:', e);
      setStatus('unhealthy');
    }
  }

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <div className={`healthbar healthbar--${status}`}>
      <div className="healthbar__content">
        <div className="healthbar__status">
          <span className="healthbar__dot" />

          <span className="healthbar__message">
            {status === "healthy" && "Servicios dados de alta y funcionando"}
            {status === "unhealthy" && "Servicios no disponibles"}
            {status === "loading" && "Validando conexión con servicios"}
            {status === "unknown" && "Estado de servicios desconocido"}
          </span>
        </div>

        <div>
          <p className="healthbar__label">
            <strong>API: </strong> {status}.
          </p>
          <p className="healthbar__label">
            <strong>Mensaje: </strong> {message}.
          </p>
        </div>
      </div>
    </div>
  );
}
