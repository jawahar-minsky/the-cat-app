import { useParams } from "react-router"
import { useBreedRefImages, useCatBreedData } from "../hooks/useQueryAPI"
import { useMemo } from "react"
import CatBreedImages from "./CatBreedImages"

const BreedDetailsPage = () => {
    const { breedId } = useParams()
    const { data:breedData, isLoading, error, isFetching } = useCatBreedData()
    const refUrl = useMemo(() => {
        if(!breedData) return null;

        const ref = breedData.filter(b => b.id === breedId)[0]
        console.log(ref)
        return ref?.reference_image_id
    },[breedData])
    const { data:breedUrl } = useBreedRefImages({refId:refUrl})
    const breed = breedData?.filter(info => info.id===breedId)[0]
    
    
    
    if (isLoading) return <p>Loading... </p>
    if (isFetching) return <p>Updating...</p>
    if (error) return <p>An error has occured: + {error.message}</p>

    console.log(breedId)
    //console.log(breed)
    console.log(breedUrl)
    return (
        <div className='bg-amber-100'>
            <div className="font-bold text-6xl/loose text-center bg-amber-800 text-white">{breed.name}</div>
            <div className='w-full h-full p-4'>
                <div className='flex flex-col sm:flex-row'>
                    <div className='w-full md:w-250 h-inherit m-4 p-4 bg-amber-800 rounded-xl'>
                        <div>
                            <img
                              className='w-full h-full rounded-xl'
                              src={breedUrl}
                            />
                        </div>
                        {/* {breed.wikipedia_url && <div className='mt-5 text-xl text-white'><span className='mr-2'>Wikipedia:</span><a href={breed.wikipedia_url}>{breed.wikipedia_url}</a></div>}
                        {breed.vetstreet_url && <div className='mt-5 text-xl text-white'><span className='mr-2'>Vetstreet:</span><a href={breed.vetstreet_url}>{breed.vetstreet_url}</a></div>} */}
                    </div>
                    <div className='m-4 leading-10 text-xl'>
                        {breed.origin && <div className=''><span className='font-bold'>Country of Origin:</span><span> {breed.origin}</span></div>}
                        {breed.life_span && <div><span className='font-bold'>Life Span:</span><span> {breed.life_span}</span></div>}
                        {breed.temperament && <div><span className='font-bold'>Temperament:</span><span> {breed.temperament}</span></div>}
                        {breed.description && <div><span className='font-bold'>About the Cat:</span><span> {breed.description}</span></div>}
                        {breed.stranger_friendly && <div><span className='font-bold'>Stranger Friendly:</span><span> {breed.stranger_friendly} out of 5</span></div>}
                        {breed.child_friendly && <div><span className='font-bold'>Child Friendly:</span><span> {breed.child_friendly} out of 5</span></div>}
                        {breed.dog_friendly && <div><span className='font-bold'>Dog Friendly:</span><span> {breed.dog_friendly} out of 5</span></div>}
                        {breed.intelligence && <div><span className='font-bold'>Intelligence:</span><span> {breed.intelligence} out of 5</span></div>}
                        {breed.adaptability && <div><span className='font-bold'>Adaptability:</span><span> {breed.adaptability} out of 5</span></div>}
                        {breed.energy_level && <div><span className='font-bold'>Energy Level:</span><span> {breed.energy_level} out of 5</span></div>}
                        {breed.affection_level && <div><span className='font-bold'>Affection Level:</span><span> {breed.affection_level} out of 5</span></div>}
                        <div><span className='font-bold'>Rare?:</span><span> {breed.rare==1?'Yes':'No'}</span></div>
                        <div><span className='font-bold'>Hairless?:</span><span> {breed.hairless==1?'Yes':'No'}</span></div>
                    </div>
                </div>
                <CatBreedImages
                  breed={breed.id}
                />
            </div>
        </div>
    )
}

export default BreedDetailsPage