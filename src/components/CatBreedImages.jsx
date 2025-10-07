import { useOutletContext } from "react-router"
import { useBreedImages } from "../hooks/useQueryAPI"
import ImageCard from "../Elements/ImageCard"
import catLoading from '../assets/cat-loading-2.gif'
import catError from "../assets/cat-error-page.jpg"
import { useEffect, useRef } from "react"

const CatBreedImages = ({breed, horizontal=false}) => {

    const scrollRef = useRef()
    useEffect(() => {
        const element = scrollRef.current;
        if (element) {
            const onWheel = (e) => {
                e.preventDefault()
                element.scrollLeft += e.deltaY
            }
            element.addEventListener('wheel', onWheel)
            return () => element.removeEventListener('wheel', onWheel)
        }
    }, [])
    const { data:catData, isLoading, error, isFetching } = useBreedImages({breedId: breed})
    if (isLoading) return <img src={catLoading} alt='Loading...' />
    if (isFetching) return <img src={catLoading} alt='Updating...' />
    if (error) return <div className='w-full h-screen flex flex-col items-center justify-center'><img src={catError} alt="Sorry!" /><p className='text-2xl font-bold'>An error has occured: + {error.message}</p></div>
    if (catData) {
        console.log(catData)
    }

    const items = ['item 1', 'item 2','item 3', 'item 4','item 5', 'item 6','item 7', 'item 8','item 9', 'item 10','item 11', 'item 12','item 13', 'item 14','item 15', 'item 16']
    return (
        <>
            {horizontal?(
                <div
                  ref={scrollRef}
                  className='overflow-x-hidden whitespace-nowrap'
                  style={{
                    overflowX: 'hidden',
                    whiteSpace: 'nowrap'
                  }}
                >
                    {items?.map((info, index) => (
                        <div
                          style={{
                            display: 'inline-block',
                            width: '200px',
                            height: '100px',
                            background: 'blue'
                          }}
                        >{info}
                        </div>
                        ))
                        // <img
                        //     key={info.id}
                        //     className=" inline-block w-100 h-100 object-contain rounded-xl mx-8"
                        //     src={info.url}
                        //     alt={ info.alt || 'No image' }
                        // />
                    }
                </div>
            ):(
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
        </>
    )
}

export default CatBreedImages