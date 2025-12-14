import axios from 'axios';
import * as https from 'https';
import * as fs from 'fs';

// Carga opcional del certificado raíz del sistema
let ca: Buffer | undefined;
let rejectUnauthorized = true;

try {
  const caPath = '/etc/ssl/certs/ca-certificates.crt';
  if (fs.existsSync(caPath)) {
    ca = fs.readFileSync(caPath);
  }
} catch (err) {
  // tslint:disable-next-line:no-console
  console.warn('⚠️ No se pudo cargar el bundle de certificados:', err);
}

if (process.env.ALLOW_INSECURE_SSL === 'true') {
  rejectUnauthorized = false;
  ca = undefined;
}

const httpsAgent = new https.Agent({
  rejectUnauthorized,
  ca,
});

/**
 * Call a GET http request
 * @param {string} url
 * @param {any} headers
 * @param {AbortSignal} signal
 * @return {any}
 */
export const GET = async (
  url: string = '',
  headers: any = {
    'Content-Type': 'application/json',
  },
  signal?: AbortSignal,
): Promise<any> => {
  return axios.get(url, {
    headers,
    signal,
    httpsAgent,
  });
};

/**
 * Call a POST http request
 * @param {string} url
 * @param {any} headers
 * @param {any} body
 * @param {AbortSignal} signal
 * @return {any}
 */
export const POST = async (
  url: string = '',
  body: any = {},
  headers: any = {
    'Content-Type': 'application/json',
  },
  signal?: AbortSignal,
) => {
  return axios.post(url, body, {
    headers,
    signal,
    httpsAgent,
  });
};

/**
 * Call a PUT http request
 * @param {string} url
 * @param {any} headers
 * @param {any} body
 * @param {AbortSignal} signal
 * @return {any}
 */
export const PUT = async (
  url: string = '',
  body: any = {},
  headers: any = {
    'Content-Type': 'application/json',
  },
  signal?: AbortSignal,
) => {
  return axios.put(url, body, {
    headers,
    signal,
    httpsAgent,
  });
};

/**
 * Call a DELETE http request
 * @param {string} url
 * @param {any} headers
 * @param {any} body
 * @param {AbortSignal} signal
 * @return {any}
 */
export const DELETE = async (
  url: string = '',
  body: any = {},
  headers: any = {
    'Content-Type': 'application/json',
  },
  signal?: AbortSignal,
) => {
  return axios.delete(url, {
    headers,
    data: body,
    signal,
    httpsAgent,
  });
};
