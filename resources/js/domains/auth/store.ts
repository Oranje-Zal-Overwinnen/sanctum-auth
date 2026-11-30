import { computed, ref } from 'vue';
import { isAxiosError } from 'axios';
import { getCsrfCookie, getRequest, postRequest } from '@/services/http';
import { setMessage } from '@/services/error';
import type { LoginCredentials, User } from './types';

interface ApiResource<T> {
    data: T;
}

const user = ref<User | null>(null);
const loading = ref(false);

let ready: Promise<void> | null = null;

const getters = {
    user: computed(() => user.value),
    isAuthenticated: computed(() => user.value !== null),
    loading: computed(() => loading.value),
};

const setters = {
    setUser: (value: User | null) => {
        user.value = value;
    },
};

const actions = {
    /**
     * Haalt de ingelogde gebruiker op via /api/me.
     */
    async fetchMe(): Promise<User | null> {
        loading.value = true;

        try {
            const { data } = await getRequest<ApiResource<User>>('api/me');
            user.value = data.data;

            return data.data;
        } catch (error) {
            user.value = null;

            const response = isAxiosError(error) ? error.response : undefined;
            const responseMessage = (response?.data as { message?: string } | undefined)?.message;

            // Een 401 betekent simpelweg: niet ingelogd. Dat is geen fout.
            if (response?.status !== 401) {
                setMessage(responseMessage ?? 'Kon de gebruiker niet ophalen.');
            }

            return null;
        } finally {
            loading.value = false;
        }
    },

    /**
     * Logt in via de stateful Sanctum-flow. Eerst wordt de CSRF-cookie
     * opgehaald, daarna worden de credentials naar POST /login gestuurd.
     */
    async login(credentials: LoginCredentials): Promise<boolean> {
        loading.value = true;

        try {
            await getCsrfCookie();

            const { data } = await postRequest<ApiResource<User>>('login', credentials);
            user.value = data.data;

            return true;
        } catch (error) {
            user.value = null;

            const response = isAxiosError(error) ? error.response : undefined;
            const responseMessage = (response?.data as { message?: string } | undefined)?.message;

            // Bij een 422 toont de error-service de veldfouten al.
            if (response?.status !== 422) {
                setMessage(responseMessage ?? 'Inloggen is niet gelukt. Probeer het opnieuw.');
            }

            return false;
        } finally {
            loading.value = false;
        }
    },

    async logout(): Promise<void> {
        loading.value = true;

        try {
            await postRequest('logout');
        } catch {
            // De sessie kan al verlopen zijn; de lokale state wordt toch gewist.
        } finally {
            user.value = null;
            loading.value = false;
        }
    },

    /**
     * Zorgt dat de sessie één keer wordt gecontroleerd voordat de router
     * de eerste pagina toont.
     */
    async ensureReady(): Promise<void> {
        if (!ready) {
            ready = actions.fetchMe().then(() => undefined);
        }

        return ready;
    },
};

export const authStore = { getters, setters, actions };
