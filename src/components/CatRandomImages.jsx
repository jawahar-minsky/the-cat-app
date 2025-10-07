import { useCatAPIData } from "../hooks/useQueryAPI"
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

    return (
        <div className={`columns-1 sm:columns-2 md:columns-3 gap-4 p-4 bg-img-bg align-center`}>
        {catData?.map(info => (
            <div
              key={info.id}
              className='break-inside-avoid rounded-xl mx-auto mb-4'
            >
                <img
                className="w-full object-contain rounded-xl"
                src={info.url}
                alt={ info.alt || 'No image' }
                />
            </div>
        ))}
        </div>
    )
}

export default CatRandomImages