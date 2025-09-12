import { infiniteQueryOptions } from "@tanstack/react-query"
import { useBreedImages, useCatAPIData } from "../hooks/useQueryAPI"
import ImageCard from "../Elements/ImageCard"
import { useOutletContext } from "react-router"

const CatRandomImages = () => {
    const { data:catData, isLoading, error, isFetching } = useCatAPIData()
    if (isLoading) return <p>Loading... </p>
    if (isFetching) return <p>Updating...</p>
    if (error) return <p>An error has occured: + {error.message}</p>
    if (catData) {
        console.log(catData)
    }
    // else {
    //     const { data:catData, isLoading, error, isFetching } = useCatAPIData()
    // }
    // if (isLoading) return <p>Loading... </p>
    // if (isFetching) return <p>Updating...</p>
    // if (error) return <p>An error has occured: + {error.message}</p>
    return (
        <div className='flex flex-row flex-wrap gap-16 p-8 bg-amber-100 justify-around'>
        {catData?.map(info => (
            <ImageCard
              key={info.id}
              url={info.url}
            />
        ))}
        </div>
    )
}

export default CatRandomImages