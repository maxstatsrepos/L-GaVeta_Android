<div align="center">

<img src="build/icon.ico" alt="L´GaVeta" width="120" height="120" />

# L´GaVeta · Android

**POS local-first para mipymes cubanas. Caja e inventario en CUP, con o sin internet.**

[![Android](https://img.shields.io/badge/Android-APK-02f5a1?style=for-the-badge&logo=android&logoColor=07191e)](https://github.com/maxstatsrepos/L-GaVeta_Android)
[![Capacitor](https://img.shields.io/badge/Capacitor-7-02f5a1?style=for-the-badge&logo=capacitor&logoColor=07191e)](https://capacitorjs.com)
[![SQLite](https://img.shields.io/badge/SQLite-Capacitor--SQLite-02f5a1?style=for-the-badge&logo=sqlite&logoColor=07191e)](https://github.com/capacitor-community/sqlite)
[![React](https://img.shields.io/badge/React-19-02f5a1?style=for-the-badge&logo=react&logoColor=07191e)](https://react.dev)
[![License](https://img.shields.io/badge/License-MIT-02f5a1?style=for-the-badge&logo=opensourceinitiative&logoColor=07191e)](LICENSE)

</div>

---

## 🧭 ¿Qué es L´GaVeta?

**L´GaVeta** es un punto de venta (POS) **local-first** diseñado para mipymes cubanas. Opera **completamente sin internet**, guarda todo en una base **SQLite nativa de Android** y trabaja en **CUP entero**.

Esta es la **versión Android**: app nativa construida con **Capacitor 7** y **@capacitor-community/sqlite**. Se distribuye como **APK sideload** (instalación directa, sin Play Store).

> 🌐 ¿Buscas web? → [lgaveta-web](https://github.com/maxstatsrepos/L-GaVeta_Web)  
> 🖥️ ¿Buscas escritorio? → [lgaveta-pc](https://github.com/maxstatsrepos/L-GaVeta_PC)

---

## ✨ Características

| | |
|---|---|
| 🛒 **Caja rápida** | Agrega productos, cobra en efectivo, transferencia o mixto. Vuelto calculado automáticamente. |
| 📦 **Inventario** | Stock, costo, margen, precio manual, alertas de stock bajo. |
| 💰 **Turnos y caja** | Apertura con fondo inicial, cierre con conteo ciego o asistido, cuadre por método de pago. |
| 🧾 **Historial** | Ventas con método de pago, referencia de transferencia y costo histórico congelado. |
| 🔐 **Modo dueño** | PIN protegido con PBKDF2-SHA256 (100k iteraciones). Acciones sensibles requieren PIN. |
| 💾 **Respaldo** | Exportar/restaurar JSON validado. |
| 📴 **Offline** | Funciona sin internet. Los datos viven en tu teléfono. |
| 🇨🇺 **CUP entero** | Montos como enteros de CUP. Precio sugerido redondeado al alza. |
| 📲 **Sideload** | APK instalable directamente, sin Play Store. Ideal para Cuba. |
| 🎨 **Icono personalizado** | Generado desde `build/icon.ico` a todos los mipmaps. |

---

## 🚀 Inicio rápido

```bash
# 1. Clonar
git clone https://github.com/TU_USUARIO/lgaveta-android.git
cd lgaveta-android

# 2. Instalar dependencias
npm ci

# 3. Sincronizar Capacitor
npm run android:sync

# 4. Abrir en Android Studio
npm run android:open

# 5. Compilar APK debug (lo que hace CI)
npm run android:build

# 6. Correr en dispositivo conectado
npm run android:run
```

El APK debug sale en `android/app/build/outputs/apk/debug/app-debug.apk`.

> **PIN por defecto**: `2468`. Cámbialo en **Respaldo → PIN del dueño**.

---

## 🧱 Stack

| Capa | Tecnología |
|---|---|
| UI | React 19 + TypeScript 5.9 |
| Build | Vite 7 + `vite-plugin-singlefile` |
| Estilos | Tailwind CSS v4 |
| Nativo | Capacitor 7 (Android) |
| Base de datos | **@capacitor-community/sqlite** (SQLite nativo, WAL, `synchronous=FULL`) |
| Seguridad | PBKDF2-SHA256 (WebCrypto) |
| Tests | Vitest 4 |
| Iconos | Lucide React |
| SDK | compileSdk 35 · JDK 21 |

---

## 📁 Estructura

```
lgaveta-android/
├─ .github/workflows/main.yml    # CI: typecheck + tests + build + APK
├─ build/icon.ico                # Icono fuente
├─ capacitor.config.ts           # appId cu.lgaveta.pos · appName L´GaVeta
├─ index.html                    # Entrada Vite
├─ package.json
├─ tsconfig.json
├─ vite.config.ts                # singlefile para Capacitor
├─ android/                      # Proyecto nativo (cap add android)
│  ├─ app/
│  │  ├─ build.gradle            # signingConfigs.release (opcional)
│  │  └─ src/main/
│  │     ├─ AndroidManifest.xml
│  │     └─ res/
│  │        ├─ mipmap-*/ic_launcher.png        # Generados desde build/icon.ico
│  │        └─ values/strings.xml               # app_name L´GaVeta
│  ├─ build.gradle
│  ├─ gradlew
│  └─ variables.gradle           # compileSdk 35 · targetSdk 35
└─ src/
   ├─ main.tsx
   ├─ App.tsx                    # UI completa (páginas + modales)
   ├─ index.css                  # Tema oscuro #07191e / #02f5a1
   ├─ assets/icon.ico            # Icono importado en la UI
   ├─ utils/cn.ts
   └─ lib/
      ├─ types.ts
      ├─ constants.ts
      ├─ money.ts
      ├─ security.ts
      ├─ parsers.ts
      ├─ backupValidation.ts
      ├─ repository.ts
      ├─ capacitorSqliteRepository.ts  # Implementación SQLite nativo
      ├─ runtime.ts                    # Factory (Android → Capacitor SQLite)
      ├─ sqliteSchema.ts               # Migraciones v1 + v2 (seeded)
      ├─ format.ts
      └─ money.test.ts
```

---

## 🔐 Seguridad

- **PIN** derivado con **PBKDF2-SHA256**, 100 000 iteraciones, salt aleatorio 16 bytes.
- Comparación en **tiempo constante**.
- Sesión de dueño con **expiración de 5 minutos** y limpieza al cambiar de ventana/visibilidad.
- **Validación runtime** de todos los payloads (productos, ventas, pagos).
- **Backups validados** semánticamente (UUID v4, sumas, métodos únicos, un solo turno abierto).
- **Sin red**: no hay peticiones externas. `androidScheme: "https"` → `https://localhost` → secure context.

> ⚠️ La base SQLite se guarda en el almacenamiento privado de la app. Desinstalar la app **borra la base**. Exporta un respaldo JSON frecuentemente.

---

## 💾 Respaldo y restauración

- **Exportar JSON**: incluye productos, turnos, ventas, items, pagos y el hash del PIN.
- **Restaurar**: valida el archivo completo antes de reemplazar los datos locales.
- **Validaciones**: UUID v4, montos enteros, coherencia temporal, totales de venta vs items, pagos vs total, métodos únicos, SKU activo único, un solo turno abierto.
- Los backups **no se envían a ningún servidor**.

### 📂 Ubicación de datos

| Plataforma | Ruta |
|---|---|
| Android | Almacenamiento privado de la app (`/data/data/cu.lgaveta.pos/databases/lagabtaSQLite.db`) |

---

## 🧪 Tests

```bash
npm test
```

Cubre:
- `money.test.ts`: precio sugerido, precio manual, vuelto, pagos mixtos, rechazo de decimales, ganancia estimada.

> La lógica de `CapacitorSqliteRepository` se prueba vía el mismo dominio (`money.ts`, `backupValidation.ts`, `parsers.ts`). Tests de contrato para el repo nativo están en el roadmap.

---

## 🏗️ CI / Build

El workflow `.github/workflows/main.yml` corre en cada push a `main`:

1. **Job `web`** (gate): `npm ci` → `tsc --noEmit` → `npm test` → `npm run build`.
2. **Job `android`**: `npm ci` → `tsc --noEmit` → `npm run build` → `npx cap sync android` → `./gradlew assembleDebug` → sube `*.apk` como artifact **`LGaVeta-android-debug`**.

Descarga el artifact desde **Actions → Build LGaVeta Android → último run → Artifacts**.

> El job `android` usa **JDK 21** (Capacitor 7 compila con `sourceCompatibility 21`). Instala `platforms;android-35` y `build-tools;35.0.0`.

### 📲 Instalar el APK offline

1. Descarga `LGaVeta-android-debug` del artifact (o el `.apk` release del GitHub Release).
2. Cópialo al teléfono por **USB**, **Bluetooth** o **tarjeta SD**.
3. Ábrelo desde el explorador de archivos.
4. Activa **"Instalar apps desconocidas"** si el sistema lo pide.
5. Instala y abre.

---

## 🎨 Icono de la app

El icono del launcher se genera desde `build/icon.ico` a todos los `mipmap-*` (`mdpi` 48, `hdpi` 72, `xhdpi` 96, `xxhdpi` 144, `xxxhdpi` 192). Si cambias `build/icon.ico`, regenera los mipmaps con el workflow `Generate Android icons` (o `npx cap sync android` + copiar manualmente).

> ⚠️ `ic_launcher.png` e `ic_launcher_round.png` deben estar en `android/app/src/main/res/mipmap-*/`.

---

## 🎨 Tema

| Token | Valor |
|---|---|
| Fondo | `#07191e` |
| Acento / texto | `#02f5a1` |
| Superficie | `#0a2228` |
| Superficie 2 | `#0d2a31` |
| Borde | `#123239` |
| Peligro | `#ff5d6c` |
| Advertencia | `#f5b942` |

---

## 🗺️ Roadmap

- [x] Caja rápida con pagos mixtos
- [x] Inventario con stock bajo
- [x] Turnos con conteo ciego
- [x] Historial con referencias de transferencia
- [x] Respaldo/restauración JSON validado
- [x] Modo dueño con PIN PBKDF2
- [x] Tema oscuro `#07191e` / `#02f5a1`
- [x] Icono personalizado en el launcher
- [ ] Release APK firmado (keystore estable)
- [ ] GitHub Releases en tags `v*`
- [ ] Splash screen personalizado
- [ ] Tests de contrato para `CapacitorSqliteRepository`
- [ ] Exportar CSV de ventas
- [ ] Impresión de ticket (Bluetooth)

---

## 🤝 Contribuir

1. Fork del repo.
2. Crea una rama: `git checkout -b feature/mi-cambio`.
3. Commit: `git commit -m "feat: mi cambio"`.
4. Push: `git push origin feature/mi-cambio`.
5. Abre un Pull Request.

---

## 📄 Licencia

MIT © L´GaVeta

---

<div align="center">

**Hecho con 💚 para mipymes cubanas.**

`#07191e` · `#02f5a1`

</div>
