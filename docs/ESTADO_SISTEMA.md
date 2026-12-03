# Estado del Sistema: Mac (Código) vs Piave (Despliegue e Infraestructura)
**Fecha de levantamiento:** 2026-12-03 10:46:16
**Servidor Remoto (Infraestructura y Producción):** piave (100.126.211.117)
**Host Local (Desarrollo):** dstefene1-mac

---

## 1. Servidor Físico Piave (Host y Recursos)
- **HOSTNAME:** `piave`
- **KERNEL:** `6.8.0-149-generic`
- **UPTIME:** `up 1 week, 2 days, 14 hours, 16 minutes`
- **DISK_USAGE:** `65G/232G (30% en uso)`
- **RAM_USAGE:** `2205MB / 7829MB (28.2%)`
- **PODMAN_VER:** `podman version 4.9.3`

# Verificar buckets de storage
echo "### 1.2 Storage Buckets (condo-sb-storage)" >> ""
echo "" >> ""
for bucket in colillas comprobantes-pago certificaciones evidencias-infracciones actas-asambleas; do
  count=
  if [ "" = "1" ]; then
    echo "- Bucket ``: ✅ registrado" >> ""
  else
    echo "- Bucket ``: ❌ no encontrado" >> ""
  fi
done
echo "" >> ""
- **Base de Datos:** `postgres`
- **Tamaño en Disco:** `17 MB`
- **Conexiones Activas:** `6`

---

## 2. Auditoría del Frontend Desplegado en Piave (Runtime)

| Parámetro Evaluado | Valor Detectado en Piave |
| :--- | :--- |
| **Contenedor Web** | `stage-stage-condominio-app` |
| **Estado del Contenedor** | `running` |
| **Último Inicio / Reinicio** | `2026-12-03 13:46:04.915609231 +0000 UTC` |
| **Veces Reiniciado (Crash count)** | `0` |
| **Directorio Servido (Web Root)** | `/app/dist` |
| **Fecha de Compilación en Piave** | `2026-12-03 13:45:28.000000000 +0000` |
| **Título HTML Desplegado** | `<title>Sistema de Administración de Condominios</title>` |
| **Respuesta HTTP Puerto :3002** | `200` |
| **Servidor Web Interno** | `` |

### 2.1 Verificación de Código Compilado en Piave vs Fuente Mac
| Funcionalidad | En Código Local (Mac) | En Bundle JS Desplegado (Piave) | Estado de Despliegue |
| :--- | :--- | :--- | :--- |
| **Toggle Ver Contraseña** | ✅ En código fuente | `NO ENCONTRADO EN BUNDLE` | ⚠️ Requiere nuevo build en Piave |
| **Badge y Reglas Superadmin** | ✅ En código fuente | `PRESENTE EN BUNDLE` | ✅ Desplegado y Activo |

### 2.2 Archivos Estáticos Servidos por Nginx en Piave
```text

```

---

## 3. Estado de la Pila de Contenedores e IP Internas
| Contenedor | IP Interna Podman | Estado / Uptime | Puertos Expuestos |
| :--- | :--- | :--- | :--- |
| `svc-db` | `Created` | Created | `` |
| `svc-storage` | `Created` | Created | `` |
| `svc-gateway` | `Up 9 days
10.89.1.2` | Up 9 days | `` |
| `svc-mailhog` | `Created` | Created | `127.0.0.1:8025->8025/tcp` |
| `svc-pg-meta` | `Created` | Created | `127.0.0.1:8090->8080/tcp` |
| `svc-rest` | `Created` | Created | `` |
| `rollback-test-db` | `Exited (0) 10 days ago` | Exited (0) 10 days ago | `` |
| `svc-kong` | `Created` | Created | `127.0.0.1:8000->8000/tcp` |
| `svc-email` | `Created` | Created | `127.0.0.1:8091->8091/tcp` |
| `stage-sb-db` | `Created` | Created | `100.126.211.117:54321->5432/tcp` |
| `concierge-test` | `Exited (0) 10 days ago` | Exited (0) 10 days ago | `0.0.0.0:3003->3000/tcp` |
| `stage-new` | `Created` | Created | `0.0.0.0:3005->3000/tcp` |
| `concierge-test2` | `Exited (0) 10 days ago` | Exited (0) 10 days ago | `0.0.0.0:3006->3000/tcp` |
| `stage-condominio-app-v2` | `Created` | Created | `100.126.211.117:3002->3000/tcp` |
| `condo-sb-db` | `Up 9 days (healthy)
10.89.5.109` | Up 9 days (healthy) | `` |
| `condo-sb-studio` | `Up 9 days
10.89.5.115` | Up 9 days | `127.0.0.1:8280->3000/tcp` |
| `condo-sb-inbucket` | `Up 9 days
10.89.5.116` | Up 9 days | `100.126.211.117:9100->9000/tcp` |
| `condo-sb-rest` | `Up 9 days
10.89.5.110` | Up 9 days | `` |
| `condo-sb-auth` | `Up 9 days
10.89.5.112` | Up 9 days | `` |
| `condo-sb-storage` | `Up 9 days
10.89.5.113` | Up 9 days | `` |
| `condo-sb-meta` | `Up 9 days
10.89.5.114` | Up 9 days | `` |
| `condo-sb-kong` | `Up 9 days (healthy)
10.89.5.111` | Up 9 days (healthy) | `100.126.211.117:8200->8000/tcp` |
| `vaultwarden` | `Created` | Created | `100.126.211.117:8222->80/tcp` |
| `svc-push` | `Up 9 days
10.89.1.26` | Up 9 days | `` |
| `agent-orchestrator-postgres` | `Up 9 days (healthy)
10.89.2.2` | Up 9 days (healthy) | `127.0.0.1:55432->5432/tcp` |
| `stage-sb-studio` | `Created` | Created | `100.126.211.117:8180->3000/tcp` |
| `stage-sb-kong` | `Created` | Created | `100.126.211.117:8100->8000/tcp` |
| `stage-sb-inbucket` | `Created` | Created | `100.126.211.117:9000->9000/tcp` |
| `stage-sb-rest` | `Created` | Created | `` |
| `stage-sb-auth` | `Created` | Created | `` |
| `stage-sb-storage` | `Created` | Created | `` |
| `stage-sb-meta` | `Created` | Created | `` |
| `stage-demo-app` | `Up 9 days
10.89.3.127` | Up 9 days | `127.0.0.1:3000->3000/tcp, 100.126.211.117:3000->3000/tcp` |
| `agent-orchestrator` | `Up 9 days
10.89.2.136` | Up 9 days | `100.126.211.117:18080->8080/tcp, 127.0.0.1:18080->8080/tcp` |
| `trading-bot-conservative` | `Up About an hour` | Up About an hour | `` |
| `trading-bot-aggressive` | `Up About an hour` | Up About an hour | `` |
| `trading-bot-moderate` | `Up About an hour` | Up About an hour | `` |
| `stage-stage-condominio-app` | `Up 14 seconds (starting)
10.89.5.118` | Up 14 seconds (starting) | `127.0.0.1:3002->3000/tcp, 100.126.211.117:3002->3000/tcp` |

---

## 4. Base de Datos en Piave: Tablas y Registros Reales
| Esquema | Tabla | Total Registros |
| :--- | :--- | :--- |


### Cuadre de Alícuotas por Condominio (Ley N° 21.442)
| Condominio | RUT | Unidades Reales | Suma de Alícuota | Estado Legal |
| :--- | :--- | :--- | :--- | :--- |


---

## 5. Pruebas de Integración Kong API Gateway (:8200)
| Tabla / Recurso | Código HTTP Real | Estado de la API |
| :--- | :--- | :--- |


---

## 6. Código Local en Mac
- **Ruta:** `/Users/stefenello/development/stage-condominio-app`
- **Branch Git:** `main`
- **Último Commit:** `83ad6cc - refactor: remove 16 dead view files (*View.jsx) not imported by any orchestrator (2026-12-03 10:45:38 -0300)`
- **Archivos Pendientes de Commit:**
```text

```

---

## 7. Errores Detectados en Logs de Contenedores en Piave
```text
---LOG_ERROR:svc-push---
poll error getaddrinfo ENOTFOUND svc-db
poll error getaddrinfo ENOTFOUND svc-db
poll error getaddrinfo ENOTFOUND svc-db
```
