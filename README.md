# Car Maintenance Tracker

Aplicación React para registrar y hacer seguimiento del mantenimiento de hasta 3 vehículos. Los datos se guardan en localStorage, sin backend ni autenticación.

## Demo

🔗 [car-checker-car.vercel.app](https://car-checker-car.vercel.app)

## Features

- Registrar hasta 3 vehículos (marca, modelo, año, km, combustible, patente)
- Ver y editar la información de cada vehículo
- Historial de mantenimiento por vehículo (cambio de aceite, service, frenos, etc.)
- Datos persistidos en localStorage

## Stack

- React 19 + TypeScript + Vite
- CSS puro con variables CSS
- Sin librería de routing (navegación con estado)

## Estructura

```
src/
├── app/                 → App.tsx (navegación manual)
├── features/car/
│   ├── components/      → Home, CarForm, CarEdit, CarView, CarList, MaintenanceForm, MaintenanceList
│   ├── context/         → CarContext (useReducer)
│   ├── hooks/           → useCar
│   ├── services/        → carService, maintenanceService
│   └── types/           → ICarFormData, ICarFormErrors
├── shared/
│   └── services/        → MockStorage (wrapper de localStorage)
└── types/               → global.ts (ICar, IMaintenanceRecord)
```

## Correr localmente

```bash
npm install
npm run dev
```
