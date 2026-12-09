# signup-shield

[![npm](https://img.shields.io/npm/v/signup-shield.svg)](https://www.npmjs.com/package/signup-shield)

**Detecta registros falsos o de bots en formularios de alta.** Le pasás los datos del registro y te devuelve un puntaje de riesgo de 0 a 100, un nivel (`low` / `medium` / `high`) y la lista de señales que lo explican. No bloquea nada por su cuenta: vos decidís si aceptás, pedís captcha, pedís verificación o bloqueás.

**[Demo en vivo](https://benzepeda.github.io/signup-shield/)** · [English README](README.md) (documentación completa)

## Instalación

```sh
npm install signup-shield
```

Trae tipos de TypeScript, ESM y CommonJS. **Sin dependencias.** Funciona en Node 18+, Deno, Bun y en el navegador (salvo la consulta de MX).

## Uso

```ts
import { assess } from "signup-shield";

const r = assess({
  email: req.body.email,
  name: req.body.name,
  country: req.body.country, // ISO-2 declarado
  userAgent: req.headers["user-agent"],
  formStartedAt: Number(req.body.form_started_at),
  honeypot: req.body.website, // campo trampa oculto
});

if (r.level === "high") return res.status(403).end();
if (r.level === "medium") return pedirCaptcha();
```

`assessAsync()` hace lo mismo y además consulta los registros MX del dominio del correo. `checkEmailDomain(email)` hace solo esa consulta.

## Ajustes

```ts
assess(datos, {
  weights: { "hosting-asn": 10 }, // cambiar el peso de una señal
  thresholds: { medium: 40, high: 70 }, // por defecto 30 y 60
  disable: ["email-plus"],
  allowDomains: ["miempresa.example"], // anula las señales de correo
  denyDomains: ["spam.example"],
  extraDisposableDomains: ["desechable.example"],
  minFillMs: 5000, // por defecto 3000
  maxSignupsPerIp: 5, // por defecto 3
});
```

La tabla de señales y pesos, la CLI (códigos de salida 0 = low, 1 = medium, 2 = high), los ejemplos de Express y Next.js y las fuentes de las listas están en el [README en inglés](README.md).

## Privacidad

No manda datos a ningún servidor. Lo único que sale a la red es la consulta DNS de MX, y solo si usás `assessAsync`, `checkEmailDomain` o `--mx`.

## Limitaciones

No reemplaza un captcha ni una revisión humana, puede dar falsos positivos (VPN, viajes, nombres poco comunes) y las listas de dominios desechables y de redes de hosting nunca están completas. Ajustá los pesos a tu caso.

## Licencia

[MIT](LICENSE) © Ben Zepeda
