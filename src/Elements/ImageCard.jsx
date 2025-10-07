import { Link } from "react-router-dom"
import { useState } from "react"

const ImageCard = ({url, alt, showName=false, name, breedId, refId}) => {
    const [ isFavorite, setIsFavorite ] = useState(false)
    let h='full'
    if(showName) {
        h='60'
    }
    const handleFavorite = (e) => {
        setIsFavorite(!isFavorite)
    }
    return (
        <>
            {showName ? (
                <Link to={`/breed/${breedId}`}>
                    <div className={`w-60 h-80 p-2.5 bg-card-bg rounded-xl hover:shadow-2xl hover:-translate-y-4.5`}>
                        <div className={`w-fit max-w-60 h-${h} rounded-xl flex-1 items-center justify-center-safe mx-auto`}>
                            <img
                            className="max-h-60 w-full max-w-60 object-contain rounded-xl"
                            // style={{
                            //     borderRadius: '30px'
                            // }}
                            src={url}
                            alt={ alt || 'No image' }
                            />
                        </div>
                        <div>
                            <p className='text-white text-center text-2xl mt-2'>{name}</p>
                        </div>
                    </div>
                </Link>
                ):(
                    <div className={`w-60 h-80 p-2.5 bg-card-bg rounded-xl`}>
                        <div className={`w-fit max-w-55 h-${h} max-h-75 rounded-xl flex-1 items-center justify-center-safe mx-auto`}>
                            <img
                            className="max-h-75 w-full max-w-55 object-contain rounded-xl"
                            src={url}
                            alt={ alt || 'No image' }
                            />
                            
                            {showName&&(
                                <p>{name}</p>
                            )}
                        </div>
                        {/* <div className="flex items-end">
                            <label>
                                <input
                                    className='w-0 h-0 opacity-0'
                                    type='checkbox'
                                    value={isFavorite}
                                    onClick={handleFavorite}
                                />
                                <div className='ml-auto'>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-heart" viewBox="0 0 16 16" stroke="white">
                                        <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"/>
                                    </svg>
                                </div>
                            </label>
                        </div> */}
                    </div>
                )}
        </>
    )
}

export default ImageCard