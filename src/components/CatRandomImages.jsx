import { infiniteQueryOptions } from "@tanstack/react-query"
import { useBreedImages, useCatAPIData } from "../hooks/useQueryAPI"
import ImageCard from "../Elements/ImageCard"
import { useOutletContext } from "react-router"
import catLoading from '../assets/cat-loading-2.gif'
import catError from "../assets/cat-error-page.jpg"

const CatRandomImages = () => {
    const { data:catData, isLoading, error, isFetching } = useCatAPIData()
    if (isLoading) return <img src={catLoading} alt='Loading...' />
    if (isFetching) return <img src={catLoading} alt='Updating...' />
    if (error) return <div className='w-full h-screen flex flex-col items-center justify-center'><img src={catError} alt="Sorry!" /><p className='text-2xl font-bold'>An error has occured: + {error.message}</p></div>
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
        <div className='flex flex-row flex-wrap gap-16 pt-8 px-auto bg-amber-100 justify-around'>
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