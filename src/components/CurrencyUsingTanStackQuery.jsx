import React, { use, useState } from 'react'
import { currencyConverter } from '../api/PostApi'
import {useQuery} from "@tanstack/react-query"

function CurrencyUsingTanStackQuery() {
    const [amount, setAmount] = useState(0)
    const [fromCurrency, setFromCurrency] = useState("USD")
    const [toCurrency, setToCurrency] = useState("INR")

 

    const dataFetch = async()=>{
        try {
          
            const res = await currencyConverter(fromCurrency,toCurrency,amount)
            const data = res.data
            const finalData  = data.conversion_result
            return finalData
           
            
        } catch (error) {
            console.error(error.message)
          
            
        }
    }
  const {data:convertedAmount, error,isLoading,refetch} =  useQuery({
        queryKey: ["currency"],
        queryFn:()=>dataFetch(),
        enabled: false
    })

    const handleCurrencyConverter =()=>{
        if(amount>0){
            refetch()
        }
    }



    

  return (
    <div>
        <h1>Currency Converter</h1>
        <section>
            <label htmlFor="currency">Enter amount</label>
            <input type="number" name='currency' value={amount } onChange={(e) => setAmount(e.target.value)}/>
            <button disabled={isLoading || amount<=0} onClick={handleCurrencyConverter} >{isLoading?"Converting": "Convert" }</button>
        </section>
        <section>
            <label htmlFor="from">From:</label>
            <select name="from" id="" value={fromCurrency} onChange={(e)=>setFromCurrency(e.target.value)}>
                //* it can also be done using array no need to write , see following
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="INR">INR</option>
            </select>
                    <label htmlFor="to">To:</label>
            <select name="to" id="" value={toCurrency} onChange={(e)=> setToCurrency(e.target.value)}>
                {
                    ["INR", "EUR", "USD"].map((currency)=>{
                        return(
                             <option key={currency} value={currency}>{currency}</option>
                        )
                    })
                }
                
               
              
            </select>
        </section>

        {
            convertedAmount && (
                <h3>{`${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`}</h3>
            )
        }

        {
            error&& <p>{error.message}</p>
        }
      
    </div>
  )
}

export default CurrencyUsingTanStackQuery
