# Estado del Sistema: Mac (Código) vs Piave (Despliegue e Infraestructura)
**Fecha de levantamiento:** 2026-12-17 16:37:12
**Servidor Remoto (Infraestructura y Producción):** piave (100.126.211.117)
**Host Local (Desarrollo):** dstefene1-mac

---

## 1. Servidor Físico Piave (Host y Recursos)
- **HOSTNAME:** `piave`
- **KERNEL:** `6.8.0-149-generic`
- **UPTIME:** `up 3 weeks, 2 days, 20 hours, 7 minutes`
- **DISK_USAGE:** `117G/232G (53% en uso)`
- **RAM_USAGE:** `1688MB / 7829MB (21.6%)`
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
- **Tamaño en Disco:** `25 MB`
- **Conexiones Activas:** `6`

---

## 2. Auditoría del Frontend Desplegado en Piave (Runtime)

| Parámetro Evaluado | Valor Detectado en Piave |
| :--- | :--- |
| **Contenedor Web** | `stage-stage-condominio-app` |
| **Estado del Contenedor** | `running` |
| **Último Inicio / Reinicio** | `2026-12-17 19:37:01.755141477 +0000 UTC` |
| **Veces Reiniciado (Crash count)** | `0` |
| **Directorio Servido (Web Root)** | `/app/dist` |
| **Fecha de Compilación en Piave** | `2026-12-16 00:38:38.000000000 +0000` |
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
| `svc-gateway` | `Up 3 weeks
10.89.1.2` | Up 3 weeks | `` |
| `svc-mailhog` | `Created` | Created | `127.0.0.1:8025->8025/tcp` |
| `svc-pg-meta` | `Created` | Created | `127.0.0.1:8090->8080/tcp` |
| `svc-rest` | `Created` | Created | `` |
| `rollback-test-db` | `Exited (0) 3 weeks ago` | Exited (0) 3 weeks ago | `` |
| `svc-kong` | `Created` | Created | `127.0.0.1:8000->8000/tcp` |
| `svc-email` | `Created` | Created | `127.0.0.1:8091->8091/tcp` |
| `stage-sb-db` | `Created` | Created | `100.126.211.117:54321->5432/tcp` |
| `concierge-test` | `Exited (0) 3 weeks ago` | Exited (0) 3 weeks ago | `0.0.0.0:3003->3000/tcp` |
| `stage-new` | `Created` | Created | `0.0.0.0:3005->3000/tcp` |
| `concierge-test2` | `Exited (0) 3 weeks ago` | Exited (0) 3 weeks ago | `0.0.0.0:3006->3000/tcp` |
| `stage-condominio-app-v2` | `Created` | Created | `100.126.211.117:3002->3000/tcp` |
| `condo-sb-db` | `Up 3 weeks (healthy)
10.89.5.109` | Up 3 weeks (healthy) | `` |
| `condo-sb-studio` | `Up 3 weeks
10.89.5.115` | Up 3 weeks | `127.0.0.1:8280->3000/tcp` |
| `condo-sb-inbucket` | `Up 3 weeks
10.89.5.116` | Up 3 weeks | `100.126.211.117:9100->9000/tcp` |
| `condo-sb-rest` | `Up 3 weeks
10.89.5.110` | Up 3 weeks | `` |
| `condo-sb-auth` | `Up 3 weeks
10.89.5.112` | Up 3 weeks | `` |
| `condo-sb-storage` | `Up 3 weeks
10.89.5.113` | Up 3 weeks | `` |
| `condo-sb-meta` | `Up 3 weeks
10.89.5.114` | Up 3 weeks | `` |
| `condo-sb-kong` | `Up 2 weeks (healthy)
10.89.5.121` | Up 2 weeks (healthy) | `100.126.211.117:8200->8000/tcp` |
| `vaultwarden` | `Created` | Created | `100.126.211.117:8222->80/tcp` |
| `svc-push` | `Up 3 weeks
10.89.1.26` | Up 3 weeks | `` |
| `agent-orchestrator-postgres` | `Up 3 weeks (healthy)
10.89.2.2` | Up 3 weeks (healthy) | `127.0.0.1:55432->5432/tcp` |
| `stage-sb-studio` | `Created` | Created | `100.126.211.117:8180->3000/tcp` |
| `stage-sb-kong` | `Created` | Created | `100.126.211.117:8100->8000/tcp` |
| `stage-sb-inbucket` | `Created` | Created | `100.126.211.117:9000->9000/tcp` |
| `stage-sb-rest` | `Created` | Created | `` |
| `stage-sb-auth` | `Created` | Created | `` |
| `stage-sb-storage` | `Created` | Created | `` |
| `stage-sb-meta` | `Created` | Created | `` |
| `stage-demo-app` | `Up 3 weeks
10.89.3.127` | Up 3 weeks | `127.0.0.1:3000->3000/tcp, 100.126.211.117:3000->3000/tcp` |
| `agent-orchestrator` | `Up 3 weeks
10.89.2.136` | Up 3 weeks | `100.126.211.117:18080->8080/tcp, 127.0.0.1:18080->8080/tcp` |
| `mcp-news-chile` | `Up 12 days` | Up 12 days | `127.0.0.1:8090->8000/tcp, 100.126.211.117:8090->8000/tcp` |
| `systemd-redis` | `Up 2 days (healthy)
10.89.20.2` | Up 2 days (healthy) | `` |
| `redis` | `Up 2 days
10.89.10.2` | Up 2 days | `` |
| `celery-beat` | `Up 2 days
10.89.10.17` | Up 2 days | `` |
| `celery-worker` | `Up 2 days
10.89.10.19` | Up 2 days | `` |
| `fastapi` | `Up 47 hours
10.89.10.60` | Up 47 hours | `0.0.0.0:8000->8000/tcp` |
| `trading-bot-moderate` | `Up 13 hours` | Up 13 hours | `` |
| `trading-bot-aggressive` | `Up 13 hours` | Up 13 hours | `` |
| `trading-bot-conservative` | `Up 13 hours` | Up 13 hours | `` |
| `property-intelligence-frontend` | `Up 46 minutes` | Up 46 minutes | `0.0.0.0:3000->3000/tcp` |
| `stage-stage-condominio-app` | `Up 20 seconds (starting)
10.89.5.132` | Up 20 seconds (starting) | `100.126.211.117:3002->3000/tcp, 127.0.0.1:3002->3000/tcp` |
| `systemd-caddy` | `Created` | Created | `0.0.0.0:80->80/tcp, 0.0.0.0:443->443/tcp` |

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
- **Último Commit:** `dc60372 - fix: P0-1 - prevent non-superadmin users from updating their role via RLS policy (2026-12-17 16:36:34 -0300)`
- **Archivos Pendientes de Commit:**
```text

```

---

## 7. Errores Detectados en Logs de Contenedores en Piave
```text
---LOG_ERROR:condo-sb-db---
[local] 2026-12-17 19:34:23.847 UTC [2125505] postgres@postgres ERROR:  missing FROM-clause entry for table "new"
[local] 2026-12-17 19:34:39.951 UTC [2125524] postgres@postgres ERROR:  missing FROM-clause entry for table "new"
---LOG_ERROR:condo-sb-auth---
{"component":"api","error":"invalid_grant: Invalid login credentials","level":"info","method":"POST","msg":"invalid_grant: Invalid login credentials","path":"/token","referer":"http://100.126.211.117:3002","remote_addr":"191.112.210.68","request_id":"21b405c0-963f-4f12-82e9-f93c48d50245","time":"2026-12-16T19:24:02Z"}
{"component":"api","error":"invalid_grant: Invalid login credentials","level":"info","method":"POST","msg":"invalid_grant: Invalid login credentials","path":"/token","referer":"http://100.126.211.117:3002","remote_addr":"191.112.210.68","request_id":"9b93b5a6-9a65-4842-b4bf-9fc5448c0f59","time":"2026-12-16T19:26:06Z"}
{"component":"api","error":"invalid_grant: Invalid login credentials","level":"info","method":"POST","msg":"invalid_grant: Invalid login credentials","path":"/token","referer":"http://100.126.211.117:3002","remote_addr":"191.112.210.68","request_id":"74468caf-4d4e-488d-89c2-df16415be666","time":"2026-12-16T19:26:15Z"}
---LOG_ERROR:svc-push---
poll error getaddrinfo ENOTFOUND svc-db
poll error getaddrinfo ENOTFOUND svc-db
poll error getaddrinfo ENOTFOUND svc-db
```
