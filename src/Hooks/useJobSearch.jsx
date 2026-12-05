import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { publicApi } from '../api/client';

// one page of open jobs, searched and filtered by the server
const useJobSearch = (params) => {
    const { data, isPending, isError, isPlaceholderData } = useQuery({
        // starts with '/jobs', so whatever refreshes the job list refreshes this too
        queryKey: ['/jobs', params],
        queryFn: async () => (await publicApi.get('/jobs', { params })).data,
        placeholderData: keepPreviousData,
        retry: 1,
    });
    return { jobs: data?.items || [], total: data?.total || 0, page: data?.page || 1, pages: data?.pages || 1, isPending, isError, isPlaceholderData };
};

export default useJobSearch;
