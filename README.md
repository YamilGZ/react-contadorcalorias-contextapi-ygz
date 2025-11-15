# Contador de Calorías con Context API

Aplicación web para registrar comidas y ejercicios usando React + TypeScript. Permite crear, editar y eliminar actividades, clasificar calorías consumidas y quemadas, y ver un resumen dinámico que se guarda automáticamente en `localStorage` para mantener el historial al recargar la página.

## Características principales

- Formulario dinámico para registrar comidas (ingesta) y ejercicios (gasto).
- Resumen en tiempo real de calorías consumidas, quemadas y diferencia neta.
- Lista editable con acciones para modificar o eliminar actividades.
- Estado global gestionado con Context API + `useReducer`, persistido en `localStorage`.
- Estilos con Tailwind CSS y componentes optimizados para desktop y mobile.

## Tecnologías utilizadas

- React 19 + TypeScript.
- Vite 7 para el entorno de desarrollo.
- Context API, hooks personalizados y `useReducer`.
- Tailwind CSS 4 (a través de `@tailwindcss/vite`) y Heroicons.
- ESLint + TypeScript ESLint para linting.

## Requisitos previos

- Node.js >= 18 y npm >= 10.
- Git instalado para clonar el repositorio.

## Cómo clonar y ejecutar el proyecto

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/YamilGZ/react-contadorcalorias-contextapi-ygz.git
   cd react-contadorcalorias-contextapi-ygz
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```
   Vite mostrará la URL (por defecto `http://localhost:5173`) para abrir la app en el navegador.

4. **Compilar para producción (opcional)**
   ```bash
   npm run build
   npm run preview   # sirve la build generada
   ```

5. **Linting (opcional)**
   ```bash
   npm run lint
   ```

¡Listo! Con estos pasos podrás clonar el proyecto, instalar dependencias y ejecutarlo en tu entorno local. Ajusta o despliega según tus necesidades. 
