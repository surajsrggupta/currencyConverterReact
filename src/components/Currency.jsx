import React, { useState } from 'react'
import { currencyConverter } from '../api/PostApi'

function Currency() {
    const [amount, setAmount] = useState(0)
    const [fromCurrency, setFromCurrency] = useState("USD")
    const [toCurrency, setToCurrency] = useState("INR")
    const [convertedAmount, setConvertedAmount] = useState(null)
    
    const [isLoading, setIsLoading] = useState(false)
    const [isError, setIsError] = useState(false)

    const handleCurrencyConverter = async()=>{
        try {
            setIsLoading(true)
            const res = await currencyConverter(fromCurrency,toCurrency,amount)
            const data = res.data
            setConvertedAmount(data.conversion_result)
            console.log(data)
            setIsLoading(false)
            setIsError(false)
            
        } catch (error) {
            console.error(error.message)
            setIsError(true)
            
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
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="INR">INR</option>
            </select>
                    <label htmlFor="to">To:</label>
            <select name="to" id="" value={toCurrency} onChange={(e)=> setToCurrency(e.target.value)}>
                <option value="INR">INR</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
            </select>
        </section>

        {
            convertedAmount && (
                <h3>{`${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`}</h3>
            )
        }

        {
            isError&& <p>{isError.message}</p>
        }
      
    </div>
  )
}

export default Currency
