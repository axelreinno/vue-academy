import axios from 'axios';
import { ref } from 'vue';

function useFetch<TData>(url: string) {
    const data = ref<TData | null>(null);
    const loading = ref(false);
    const error = ref<Error | null>(null);

    const execute = async () => {
        loading.value = true;
        error.value = null;

        try {
            const response = await axios.get(url);
            data.value = response.data;
        }
        catch (err) {
            error.value = err as Error;
        }
        finally {
            loading.value = false;
        }
    };

    return {
        data,
        loading,
        error,
        execute,
    };
}

export default useFetch;
