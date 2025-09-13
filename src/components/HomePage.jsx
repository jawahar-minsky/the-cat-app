import { Outlet } from "react-router"
import { useCatBreedData } from "../hooks/useQueryAPI"
import { useState } from "react"
import CatRandomImages from "./CatRandomImages"
import CatBreedImages from "./CatBreedImages"
import BreedCatalogue from "./BreedCatalogue"
import catImage from "../assets/The-cat-page-1.jpg"
import catGif from "../assets/cat-1.gif"
import catLoading from "../assets/cat-loading-1.gif"
import catError from "../assets/cat-error-page.jpg"

const HomePage = () => {
    const { data:breedData, isLoading, error, isFetching } = useCatBreedData()
    const [ selectedBreed, setSelectedBreed ] = useState()
    const [ value, setValue ] = useState()
    const [ isChecked, setIsChecked ] = useState(false)
    if (isLoading) return <div className='w-full h-screen bg-[#ffe7d3]'><img className='w-full h-full object-contain m-auto' src={catLoading} alt='Loading...' /></div>
    if (isFetching) return <div className='w-full h-screen bg-[#ffe7d3]'><img className='w-full h-full object-contain m-auto' src={catLoading} alt='Updating...' /></div>
    if (error) return <div className='w-full h-screen flex flex-col items-center justify-center'>
        <img src={catError} alt="Sorry!" />
        <p className='text-2xl font-bold'>An error has occured: + {error.message}</p>
        </div>
    
    const handleChange = (e) => {
        setSelectedBreed(e.target.options[e.target.selectedIndex].id)
        setValue(e.target.value)
        setIsChecked(false)
    }

    const handleCheckbox = (e) => {
        setIsChecked(e.target.checked)
        setSelectedBreed()
        setValue()
    }
    return (
        <div className='w-100vw'>
            {/* <div className="relative mx-auto"> */}
            <h1 className='relative z-10 text-center text-6xl sm:text-6xl md:text-8xl font-bold leading-30 sm:leading-30 md:leading-48'>
                The{' '}
                <span className='relative inline-block overflow-clip'>
                    <span className='relative z-10'>C</span>
                    <span
                        className='absolute inset-0 -top-11 -left-9 md:-top-20 md:-left-16 w-30 md:w-50 bg-no-repeat bg-contain bg-left z-0 pointer-events-none'
                        style={{
                        backgroundImage: `url(${catGif})`
                        }}
                    />
                </span>
                at Page
            </h1>
            {/* </div> */}
                
                {/* <img
                    className='absolute z-5 w-2xs -top-15 left-137 m-auto object-center'
                    src={catGif}
                />
               
                <h1
                    className="font-bold z-100 text-8xl/loose text-center bg-no-repeat bg-center h-1/3"
                >
                    The Cat Page
                </h1>
            </div> */}
            
            <div className='w-full h-fit sm:pr-8 bg-amber-800 content-center'>
                <div className="w-full flex flex-col sm:flex-row justify-around items-center my-4">
                    <label
                      className="mr-2 text-white"
                      htmlFor="filter"
                    >
                        Filter by Breed:
                        <select
                          id='filter'
                          value={value}
                          onChange={handleChange}
                          className='cursor-pointer mx-4 bg-amber-950 rounded-2xl p-2.5 w-fit border-r-12 border-transparent'
                        >
                            <option value=''>Select Breed</option>
                            {breedData?.map(breed => (
                                <option
                                key={breed.id}
                                id={breed.id}
                                >
                                    {breed.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    <div className='flex items-center mt-4 sm:mt-0'>
                        <label className='relative w-16 h-8'>
                            <input
                              className='opacity-0 w-0 h-0 peer'
                              type='checkbox'
                              checked={isChecked}
                              onChange={handleCheckbox}
                            />
                            <div className="absolute cursor-pointer inset-0 bg-amber-100 transition duration-300 peer-checked:bg-amber-950 rounded-full"></div>
                            <div className="absolute cursor-pointer left-1 bottom-1 h-6 w-6 bg-white duration-300 transform peer-checked:translate-x-8 rounded-full"></div>
                        </label>
                        <span className='ml-4 text-white'>Show Breed</span>
                    </div>
                </div>
            </div>
            {isChecked?
            <BreedCatalogue
                breedData={breedData}
            />
            :(
                selectedBreed?
                <CatBreedImages
                    breed = {selectedBreed}
                />
            
            :
            <CatRandomImages />)}   
        </div>
    )
}

export default HomePage