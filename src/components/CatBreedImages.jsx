import { useOutletContext } from "react-router"
import { useBreedImages } from "../hooks/useQueryAPI"
import ImageCard from "../Elements/ImageCard"
import catLoading from '../assets/cat-loading-2.gif'
import catError from "../assets/cat-error-page.jpg"

const CatBreedImages = ({breed}) => {

    const { data:catData, isLoading, error, isFetching } = useBreedImages({breedId: breed})
    if (isLoading) return <img src={catLoading} alt='Loading...' />
    if (isFetching) return <img src={catLoading} alt='Updating...' />
    if (error) return <div className='w-full h-screen flex flex-col items-center justify-center'><img src={catError} alt="Sorry!" /><p className='text-2xl font-bold'>An error has occured: + {error.message}</p></div>
    if (catData) {
        console.log(catData)
    }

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

export default CatBreedImages