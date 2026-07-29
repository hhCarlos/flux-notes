import type { AuthLink } from "./types";

export const authLinks: AuthLink[] = [
  {
    id: 'login',
    to: '/login',
    label: 'Inicia sesión',
  },
  {
    id: 'register',
    to: '/register',
    label: '¿Aún no tienes cuenta? Regístrate',
  },
  {
    id: 'forgot-password',
    to: '/forgot-password',
    label: '¿Olvidaste tu contraseña?',
  },
];
