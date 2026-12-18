// Humo: 1 usuario virtual durante 30 s para comprobar que el servicio responde bien antes de cargarlo.
// Solo se carga la API local (GET /productos). No se dirige carga a sitios públicos.
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 1,
  duration: '30s',
  // Umbrales definidos ANTES de medir (justificación en el informe):
  // - p95 < 200 ms: la API responde desde memoria en el mismo equipo, sin red de por medio,
  //   así que lo normal son pocos milisegundos; 200 ms deja margen y aun así detecta una degradación.
  // - Errores < 1 %: en una API local cualquier error HTTP sostenido indica un problema real.
  // - Checks > 99 %: casi todas las respuestas deben traer el contenido correcto.
  thresholds: {
    http_req_duration: ['p(95)<200'],
    http_req_failed: ['rate<0.01'],
    checks: ['rate>0.99'],
  },
};

const URL = 'http://127.0.0.1:3035/productos';

export default function () {
  const res = http.get(URL);
  check(res, {
    'estado 200': (r) => r.status === 200,
    'respuesta es un arreglo': (r) => Array.isArray(r.json()),
    'incluye Cuaderno': (r) => r.json().some((p) => p.nombre === 'Cuaderno'),
  });
  sleep(1); // pausa de 1 s: simula a una persona que consulta el catálogo
}
