
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './App.css'
import Currency from './components/Currency'
import CurrencyUsingTanStackQuery from './components/CurrencyUsingTanStackQuery'

function App() {
  const queryClient = new QueryClient()
  

  return (
    <>
    {/* <Currency/> */}

    <QueryClientProvider client={queryClient}>
      <CurrencyUsingTanStackQuery />
    </QueryClientProvider>
      
    </>
  )
}

export default App
