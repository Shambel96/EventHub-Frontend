import { useAuthStore } from '../stores/auth';

export const useApi = () => {
  const config = useRuntimeConfig();
  const baseURL = (config.public.apiBaseURL as string) || 'http://localhost:5000';

  /**
   * Resolve media URLs by prepending the base URL if needed only.
   */
  const resolveMediaUrl = (path?: string | null) => {
    if (!path) return '';
    if (/^https?:\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
      return path;
    }
    const normalizedBase = baseURL.replace(/\/$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${normalizedBase}${normalizedPath}`;
  };

  const $authFetch = async <T>(request: string, options: any = {}) => {
    const authStore = useAuthStore();
    const token = authStore.token;
    const isFormData = options.body instanceof FormData;

    return $fetch<T>(request, {
      baseURL,
      ...options,
      headers: {
        Authorization: token ? `Bearer ${token}` : '',
        ...(!isFormData ? options.headers : {}),
      },
      onResponseError({ response }) {
        if (response.status === 401 && token && authStore.token === token) {
          console.error('Unauthorized access - potential token expiration');
          authStore.clearSession();
        }
      }
    });
  };


  const $fetchNoAuth = async <T>(request: string, options: any = {}) => {
    return $fetch<T>(request, {
      baseURL,
      ...options,
    });
  };

  return {
    $authFetch,
    $fetchNoAuth,
    baseURL,
    resolveMediaUrl
  };
};
