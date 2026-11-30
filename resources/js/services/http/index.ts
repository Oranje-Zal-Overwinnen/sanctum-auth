import axios, { type AxiosRequestConfig } from 'axios';
import { destroyErrors, destroyMessage, setErrorBag, setMessage } from '@/services/error';

const http = axios.create({
    baseURL: '/',
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    },
    // Stuur de sessie- en XSRF-cookies mee met ieder verzoek.
    withCredentials: true,
    withXSRFToken: true,
});

http.interceptors.request.use(
    (config) => {
        // Wis oude fouten voordat een nieuw verzoek wordt uitgevoerd.
        destroyErrors();
        destroyMessage();

        return config;
    },
    (error) => Promise.reject(error),
);

http.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 422) {
            const errors = error.response.data?.errors ?? {};

            setErrorBag(errors);

            // Alleen een algemene melding tonen als er geen veldfouten zijn.
            if (Object.keys(errors).length === 0) {
                setMessage(error.response.data?.message);
            }
        }

        return Promise.reject(error);
    },
);

export const getRequest = <T>(endpoint: string, config?: AxiosRequestConfig) => http.get<T>(endpoint, config);

export const postRequest = <T>(endpoint: string, data?: unknown) => http.post<T>(endpoint, data);

/**
 * Vraagt Sanctum om de XSRF-TOKEN-cookie te zetten. Axios neemt die cookie
 * automatisch over in de X-XSRF-TOKEN-header van het volgende verzoek.
 */
export const getCsrfCookie = () => http.get('/sanctum/csrf-cookie');

export default http;
