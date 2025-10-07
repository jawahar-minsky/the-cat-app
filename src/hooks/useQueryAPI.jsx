import { useQuery } from "@tanstack/react-query"

export const useCatAPIData = () => {
    const { data, isLoading, error, isFetching} = useQuery({
        queryKey: ['APIData'],
        queryFn: async () => {
            const response = await fetch(
                'https://api.thecatapi.com/v1/images/search?limit=100',{
                    headers: {
                        'x-api-key': 'live_wrii2HnPUk0q7wxLd8FjMgygNJt2nzRfyouYMznsofTRBIoPpbpXkRgDsy7GsA42'
                    }
                }
            )
            return await response.json()
        },
        staleTime: 1000 * 60 * 60,
        retry: 2
    })

    return { 
        data, isLoading, error, isFetching
    }
}

export const useCatBreedData = () => {
    const { data, isLoading, error, isFetching } = useQuery({
        queryKey: ['BreedData'],
        queryFn: async () => {
            const response = await fetch(
                'https://api.thecatapi.com/v1/breeds', {
                    header: {
                        'x-api-key': 'live_wrii2HnPUk0q7wxLd8FjMgygNJt2nzRfyouYMznsofTRBIoPpbpXkRgDsy7GsA42'
                    }
                }
            )
            const result = await response.json()
            return result
        }
    })

    return {
        data, isLoading, error, isFetching
    }
}

export const useBreedImages = ({breedId}) => {
    const { data, isLoading, error, isFetching } = useQuery({
        queryKey: ['BreedImages', breedId],
        queryFn: async () => {
            const response = await fetch(
                `https://api.thecatapi.com/v1/images/search?limit=100&breed_ids=${breedId}`,{
                    header: {
                        'x-api-key': 'live_wrii2HnPUk0q7wxLd8FjMgygNJt2nzRfyouYMznsofTRBIoPpbpXkRgDsy7GsA42'
                    }
                }
            )
            const result = await response.json()
            return result
        }
    })

    return {
        data, isLoading, error, isFetching
    }
}

export const useBreedRefImages = ({refId}) => {
    const { data, isLoading, error, isFetching } = useQuery({
        queryKey: ['BreedRefImages', refId],
        queryFn: async () => {
            const response = await fetch(
                `https://api.thecatapi.com/v1/images/${refId}`,{
                    header: {
                        'x-api-key': 'live_wrii2HnPUk0q7wxLd8FjMgygNJt2nzRfyouYMznsofTRBIoPpbpXkRgDsy7GsA42'
                    }
                }
            )
            const result = await response.json()
            return result
        }
    })

    return {
        data: data?.url
    }
}