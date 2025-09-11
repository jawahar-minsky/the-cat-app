import { createBrowserRouter } from "react-router";
import HomePage from "../HomePage";
import CatBreedImages from "../CatBreedImages";


const router = createBrowserRouter([
    {
        path: '/',
        element: <HomePage />,
        children: [
            {
                path: '/catimages',
                element: <CatBreedImages />
            }
        ]
    },
    // {
    //     path: '/catimages',
    //     element: <CatImages />
    // }
])

export default router