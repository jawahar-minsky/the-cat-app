import ImageCard from "../Elements/ImageCard";
import { useBreedRefImages, useCatBreedData } from "../hooks/useQueryAPI";
import { useEffect, useState } from "react";

const BreedCatalogue = ({breedData}) => {

    const [ url, setUrl ] = useState([])
    let refIds = []
    breedData.map(info => (
        refIds.push(info.reference_image_id?info.reference_image_id:'')
    ))
    console.log(refIds)

    async function fetchData(refId) {
        if (refId) {
            try {
            const response = await fetch(`https://api.thecatapi.com/v1/images/${refId}`);
            if(!response.ok) {
                throw new Error(`HTTP error: Status ${response.status}`)
            }
            const data = await response.json();
            return data
            } catch (error) {
            console.error('Error fetching data:', error);
            }
        }
        else {
            return ''
        }
    }
    async function getURL () {
        try {
            const urls = await Promise.all(
                refIds.map((id)=> id !==''?fetchData(id):'')
            )
            return urls
        } catch (error) {
            console.error('Error fetching URL', error);
        }
    }
    useEffect(()=>{
        getURL().then(result => {
        setUrl([...result])
        })
    },[])  

    return (
        <div className='flex flex-row flex-wrap gap-16 p-8 bg-amber-100 justify-around'>
        {breedData.map((info, index) => (
            <ImageCard
              key={info.id}
              url={url[index]?.url}
              alt={`Image of ${info.name}`}
              showName={true}
              name={info.name}
              breedId={info.id}
            />
        ))}
        </div>
    )
}

export default BreedCatalogue