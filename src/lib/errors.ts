/** Traduce un código HTTP de Groq a un mensaje comprensible para el usuario. */
export const friendlyErrorMessage = (status: number): string => {
  if (status === 400) return 'La petición no es válida. Prueba a escribir el mensaje de nuevo.';
  if (status === 401 || status === 403)
    return 'La clave de la API de Groq no es válida o no tiene permisos. Revisa la variable GROQ_API_KEY.';
  if (status === 404) return 'El modelo seleccionado no está disponible ahora mismo. Elige otro modelo.';
  if (status === 413) return 'La conversación es demasiado larga para el modelo. Borra la conversación y empieza de nuevo.';
  if (status === 429) return 'Has alcanzado el límite de uso gratuito de Groq. Espera unos segundos y vuelve a intentarlo.';
  if (status >= 500) return 'El servicio de Groq no responde en este momento. Inténtalo de nuevo en un minuto.';
  return 'No se pudo obtener respuesta de la IA. Inténtalo de nuevo.';
};

export const NETWORK_ERROR_MESSAGE =
  'No hay conexión con el servidor. Comprueba tu conexión a internet e inténtalo de nuevo.';

export const MISSING_KEY_MESSAGE =
  'Falta la clave de Groq. Añade GROQ_API_KEY en el archivo .env.local y reinicia el servidor.';
