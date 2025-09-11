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
        }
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
                'https://api.thecatapi.com/v1/breeds'
            )
            return await response.json()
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
            console.log(`https://api.thecatapi.com/v1/images/search?breed_ids=${breedId}`)
            console.log(result)
            return result
        }
    })

    return {
        data, isLoading, error, isFetching
    }
}