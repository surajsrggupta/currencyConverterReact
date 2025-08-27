import axios from "axios"

// https://v6.exchangerate-api.com/v6/8c71250d25b59a1415be82de/latest/USD

const api = axios.create({
    baseURL: "https://v6.exchangerate-api.com/v6/8c71250d25b59a1415be82de"
})


//get request 

const currencyConverter = (fromCurrency,toCurrency,amount)=>{
    return api.get(`/pair/${fromCurrency }/${toCurrency}/${amount}`)
}


export {currencyConverter}