import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { RouterProvider } from 'react-router'
import router from "./routes"

const queryClient = new QueryClient()
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen = {false} />
      )}
    </QueryClientProvider>
  )
}

export default App
