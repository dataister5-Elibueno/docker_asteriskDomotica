# Examen AD - Domótica Distribuida (Docker, Node.js, MySQL y Asterisk)

Aplicación distribuida de domótica con `db` (MySQL 8), `backend` (Node.js) y `asterisk` (PJSIP) en contenedores Docker sobre Ubuntu (`192.168.18.21`), vista en el host y llamadas SIP/RTP en red local.

## Estructura 
examen-ad/
├── compose.yaml
├── .env.example
├── README.md
├── backend/      # código y Dockerfile
├── db/           # script de creación del 
esquema
├── asterisk/     # Dockerfile y 
archivos .conf
└── frontend/     # vista que corre en el
host

## 1. Configuración inicial (sin subir .env)

Crea tu archivo .env a partir de .env.example (nunca subas .env al repositorio): cp .env.example .env

## 2. Levantar desde cero y verificar: En el servidor Ubuntu (192.168.18.21):

sudo docker compose up -d --build
sudo docker compose ps
sudo docker ps
Si necesitas ejecutar la imagen de Asterisk directamente con la red del host: docker run -d --name asteriks-examen --network host asteriks-examen:latest

## 3. Comandos de operación, fallos y persistencia

Detener y volver a iniciar un contenedor específico (por ejemplo, el backend por su ID o nombre): 
sudo docker stop c6fd71a92d97
sudo docker start c6fd71a92d97

Probar fallo y recuperación de MySQL (db) sin perder datos:
sudo docker compose stop db
sudo docker compose start db

Bajar y volver a subir con Docker Compose conservando el volumen de datos (sin -v):
sudo docker compose down
sudo docker compose up -d

Eliminar un contenedor forzosamente si es necesario:
sudo docker rm -f mysql

## 4. Frontend en el host

Abre o sirve la vista de frontend/ en el equipo host apuntando a
http://192.168.18.21:3000 para probar las operaciones de domótica,
validaciones (400) y respuesta ante caída de db (503).

## 5. Configurar softphones SIP (1001 y 2001)
# Computadora — Baresip (extensión 1001)
* Registrar la cuenta 1001:
  /uanew sip:1001@192.168.18.21;auth_pass=1001

(Ajusta auth_pass a la contraseña configurada para 1001 en pjsip.conf).
* Llamar al celular (2001):
  /dial 2001

(Si se utiliza MicroSIP en Windows, configurar cuenta 1001 hacia 192.168.18.21 con el usuario y clave correspondientes).

# Celular — MizuDroid (extensión 2001)
Configurar la cuenta SIP con:
* Servidor VoIP: 192.168.18.21
* Usuario: 2001
* Password: 2001PASS
Verifica en Asterisk (pjsip show endpoints) que 1001 y 2001 estén registrados y
realiza llamadas en ambos sentidos (1001 ↔ 2001) comprobando audio bidireccional.


   cp .env.example .env
   
