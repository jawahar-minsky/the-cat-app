const ImageCard = ({url}) => {
    return (
        <div className="w-60 h-80 p-2.5 bg-amber-800 rounded-xl">
            <div className="w-full h-60 rounded-xl">
                <img
                  className="h-full w-full object-cover rounded-xl"
                  src={url}
                  alt='A Cat image'
                />
            </div>
        </div>
    )
}

export default ImageCard