export const repo = 'https://github.com/bahamondeX/cauce'
export const registry = 'https://hub.docker.com/r/obahamondev/cauce/tags'
export const article = 'https://medium.com/@obahamonde/el-future-de-11-kb-que-encontramos-al-medir-cauce-contra-nginx-177810c52110'
export const image = 'docker pull obahamondev/cauce:v0.10.0'
export const release = 'v0.10.0'
export type Lang = 'es' | 'en'

export const scenarios = [
  { id: 'tls40', name: 'HTTPS · 40 TLS', values: [[47407,46062],[135,173],[16.64,20.68],[11020,7112]] },
  { id: 'tls100', name: 'HTTPS · 100 TLS', values: [[46872,39976],[134,322],[16.93,22.08],[11672,7132]] },
  { id: 'plain', name: 'HTTP/1.1 · Plaintext', values: null },
  { id: '10k', name: '10k connections', values: null },
] as const
export const metrics = [
  { name: { en: 'Throughput', es: 'Rendimiento' }, unit:'GET/s', better:'up', digits:0 },
  { name: { en: 'Tail latency (p99)', es: 'Latencia p99' }, unit:'µs', better:'down', digits:0 },
  { name: { en: 'CPU per GET', es: 'CPU por GET' }, unit:'µs', better:'down', digits:2 },
  { name: { en: 'Drained resident memory', es: 'RSS tras drenaje' }, unit:'KiB', better:'down', digits:0 },
] as const

export const configurations = [
  { id:'tls', name:{en:'TLS reverse proxy',es:'Proxy inverso TLS'}, docs:'examples/gateway-mtls.yaml',
    note:{en:'Listener and route excerpts. Supply your own PEM files, complete the upstream declarations, and validate before starting.',es:'Extractos del listener y la ruta. Añade tus PEM y completa los upstreams antes de validar.'},
    nginx:`server {
    listen 443 ssl;
    server_name example.com;
    ssl_certificate cert.pem;
    ssl_certificate_key key.pem;
    ssl_protocols TLSv1.3;
    location / {
        proxy_pass http://api;
    }
}`,
    yaml:`version: 1
proxy:
  listen: "127.0.0.1:443"
  tls:
    cert_file: cert.pem
    key_file: key.pem
    versions: [tls1.3]
  routes:
    - id: api
      host: example.com
      path_prefix: /
      upstreams: [api]` },
  { id:'balance',name:{en:'Balancing & health',es:'Balanceo y salud'}, docs:'examples/http2-health.yaml',
    note:{en:'NGINX OSS uses passive failure tracking in this example. Cauce adds active readiness probes. This is not a directive-for-directive translation.',es:'Este ejemplo de NGINX OSS usa detección pasiva. Cauce añade sondas activas. No es una traducción literal.'},
    nginx:`upstream pool {
    least_conn;
    server 127.0.0.1:8001
           max_fails=3 fail_timeout=10s;
    server 127.0.0.1:8002
           max_fails=3 fail_timeout=10s;
}
location /api {
    proxy_pass http://pool;
}`,
    yaml:`upstreams:
  - id: api-a
    address: "127.0.0.1:8001"
    health_check:
      path: /ready
      interval_ms: 2s
      timeout_ms: 500ms
      rise: 2
      fall: 3
routes:
  - id: api
    path_prefix: /api
    balance: least_connections
    upstreams: [api-a, api-b]` },
  { id:'rate',name:{en:'Rate limiting',es:'Límite de peticiones'}, docs:'examples/production-gateway.yaml',
    note:{en:'Both examples show a limit of 100 requests per second and a burst budget of 20. Queueing and accounting semantics can differ.',es:'Ambos ejemplos usan 100 peticiones por segundo y un presupuesto de ráfaga de 20. Las colas y el conteo pueden diferir.'},
    nginx:`limit_req_zone $binary_remote_addr
    zone=api:10m rate=100r/s;

location /v1 {
    limit_req zone=api burst=20 nodelay;
    limit_req_status 429;
    proxy_pass http://api;
}`,
    yaml:`rate_zones:
  api:
    key: client_ip
    max_keys: 1024
    rate_per_second: 100
    burst: 20
    reject_status: 429
routes:
  - id: api
    path_prefix: /v1
    rate_zone: api
    upstreams: [api]` },
  { id:'ws', name:{en:'WebSockets',es:'WebSockets'}, docs:'docs/CONFIGURATION.md',
    note:{en:'Cauce handles the WebSocket upgrade on an HTTP/1.1 proxy route. Production timeouts, headers and limits still need review.',es:'Cauce gestiona el upgrade de WebSocket en una ruta HTTP/1.1. Revisa los timeouts, las cabeceras y los límites para producción.'},
    nginx:`location /socket {
    proxy_pass http://realtime;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
}`,
    yaml:`routes:
  - id: socket
    host: example.com
    path_prefix: /socket
    upstreams: [realtime]` },
] as const
