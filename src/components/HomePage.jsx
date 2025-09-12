import { Outlet } from "react-router"
import { useCatBreedData } from "../hooks/useQueryAPI"
import { useState } from "react"
import CatRandomImages from "./CatRandomImages"
import CatBreedImages from "./CatBreedImages"
import BreedCatalogue from "./BreedCatalogue"

const HomePage = () => {
    const { data:breedData, isLoading, error, isFetching } = useCatBreedData()
    const [ selectedBreed, setSelectedBreed ] = useState()
    const [ value, setValue ] = useState()
    const [ isChecked, setIsChecked ] = useState(false)
    if (isLoading) return <p>Loading... </p>
    if (isFetching) return <p>Updating...</p>
    if (error) return <p>An error has occured: + {error.message}</p>
    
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
            <h1 className="font-bold text-8xl/loose text-center">The Cat Page</h1>
            <div className='w-full h-16 px-8 bg-amber-800 content-center'>
                <div className="w-full flex flex-row justify-around items-center">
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
                    <div className='flex items-center'>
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
            <div>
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
        </div>
    )
}

export default HomePage