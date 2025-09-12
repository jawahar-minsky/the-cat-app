import { createBrowserRouter } from "react-router";
import HomePage from "../components/HomePage";
import CatBreedImages from "../components/CatBreedImages";
import BreedDetailsPage from "../components/BreedDetailsPage";


const router = createBrowserRouter([
    {
        path: '/',
        element: <HomePage />,
    },
    {
        path: '/breed/:breedId',
        element: <BreedDetailsPage />
    }
    // {
    //     path: '/catimages',
    //     element: <CatImages />
    // }
])

export default router