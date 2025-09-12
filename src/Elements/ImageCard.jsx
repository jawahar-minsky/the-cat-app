import { Link } from "react-router-dom"

const ImageCard = ({url, alt, showName=false, name, breedId, refId}) => {
    let h='full'
    if(showName) {
        h='60'
    }
    return (
        <>
            {showName ? (
                <Link to={`/breed/${breedId}`}>
                    <div className="w-60 h-80 p-2.5 bg-amber-800 rounded-xl">
                        <div className={`w-full h-${h} rounded-xl`}>
                            <img
                            className="h-full w-full object-cover rounded-xl"
                            src={url}
                            alt={ alt || 'No image' }
                            />
                            {showName&&(
                                <p className='text-white text-center text-2xl mt-2'>{name}</p>
                            )}
                        </div>
                    </div>
                </Link>
                ):(
                    <div className="w-60 h-80 p-2.5 bg-amber-800 rounded-xl">
                        <div className={`w-full h-${h} rounded-xl`}>
                            <img
                            className="h-full w-full object-cover rounded-xl"
                            src={url}
                            alt={ alt || 'No image' }
                            />
                            {showName&&(
                                <p>{name}</p>
                            )}
                        </div>
                    </div>
                )}
        </>
    )
}

export default ImageCard