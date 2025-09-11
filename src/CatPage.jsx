import { infiniteQueryOptions } from "@tanstack/react-query"
import useCatAPIData from "./hooks/useQueryAPI"
import ImageCard from "./components"

const CatPage = () => {
    const { data:catData, isLoading, error, isFetching } = useCatAPIData()
    if (isLoading) return <p>Loading... </p>
    if (isFetching) return <p>Updating...</p>
    if (error) return <p>An error has occured: + {error.message}</p>
    return (
        <div className='flex flex-row flex-wrap gap-16 bg-amber-100'>
        {catData?.map(info => (
            <ImageCard
              key={info.id}
              url={info.url}
            />
        ))}
        </div>
    )
}

export default CatPage