# carChecker — instrucciones para Claude

## Qué es este proyecto

App React para trackear el mantenimiento de hasta 3 vehículos por usuario.
Por ahora es un MVP de muestra: datos en localStorage, sin backend, sin auth real.

## Stack

- React 19 + TypeScript + Vite
- CSS puro con variables CSS (sin Tailwind)
- Sin librería de routing (navegación manual con estado)
- Sin backend todavía — MockStorage wrappea localStorage

## Estructura

```
src/
├── app/           → App.tsx + AppContent (navegación manual)
├── features/car/
│   ├── components/  → Home, CarForm, CarEdit, CarView, CarList
│   ├── context/     → CarContext (useReducer)
│   ├── hooks/       → useCar (hook público del feature)
│   ├── services/    → carService (CRUD sobre MockStorage)
│   └── types/       → ICarFormData, ICarFormErrors, ICarContext
├── shared/
│   └── services/  → MockStorage (localStorage wrapper)
└── types/         → global.ts (ICar, IUser)
```

## Decisiones clave

- **Sin router**: la navegación es un `useState<PageType>` en AppContent. Si crece, migrar a React Router.
- **Mock user**: `userId = 'user_demo_123'` hardcodeado en `useCar` y `CarContext`. Auth viene después.
- **Límite 3 vehículos**: validado en `carService.save()`.
- **Sin mantenimiento todavía**: el README lo menciona, pero la entidad `ICar` no tiene registros de service. Es la próxima feature grande.

## Qué falta (próximas features)

- Registros de mantenimiento por vehículo (cambio de aceite, service, etc.)
- Auth real (OAuth Google)
- Backend real (NestJS + PostgreSQL en Railway)

## Convenciones

- Comentarios en español
- Nombres de variables y funciones en inglés
- Nunca `console.log` en código productivo
