import { useQuery } from "@tanstack/react-query"

const useCatAPIData = () => {
    const { data, isLoading, error, isFetching} = useQuery({
        queryKey: ['APIData'],
        queryFn: async () => {
            const response = await fetch(
                'https://api.thecatapi.com/v1/images/search?limit=100',
            )
            return await response.json()
        }
    })

    return { 
        data, isLoading, error, isFetching
    }
}

export default useCatAPIData