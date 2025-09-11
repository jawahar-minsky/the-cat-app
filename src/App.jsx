import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import CatPage from "./CatPage"

const queryClient = new QueryClient()
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CatPage />
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen = {false} />
      )}
    </QueryClientProvider>
  )
}

export default App
