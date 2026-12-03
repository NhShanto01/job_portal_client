import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../api/client';

// loads a public list such as /jobs or /blogs
const useList = (path) => {
    const { data = [], isPending, isError } = useQuery({
        queryKey: [path],
        queryFn: async () => (await publicApi.get(path)).data,
        retry: 1,
    });
    return { data, isPending, isError };
};

export default useList;
