let api = 'https://v6.exchangerate-api.com/v6/00f49448f23c450f03895436/latest/USD'
const fromDropDown = document.getElementById("from-currency-select")
const toDropDown = document.getElementById("to-currency-select")
const result = document.getElementById("result")
currencies = [
    "USD",
    "GEL",
    "AED",
    "AFN",
    "INR"

]

currencies.forEach((currency) => {
    const option = document.createElement("option");
    option.value = currency;
    option.text = currency;
    fromDropDown.add(option);    
})

currencies.forEach((currency) => {
    const option = document.createElement("option");
    option.value = currency;
    option.text = currency;
    toDropDown.add(option);    
})

fromDropDown.value = "GEL";
toDropDown.value = "INR";

let convertCurrency = () => {
    const amount = document.querySelector("#amount").value
    const fromCurrency = fromDropDown.value;
    const toCurrency = toDropDown.value

    if(amount.length !=0){
        fetch(api)
        .then((resp)=> resp.json())
        .then((data)=>{
            let fromExchangeRate = data.conversion_rates [fromCurrency];
            let toExchangeRate = data.conversion_rates [toCurrency];
            const convertedAmount = (amount / fromExchangeRate) *
            toExchangeRate;
            result.innerHTML = `${amount} ${fromCurrency} =
            ${convertedAmount.toFixed(2)}`;
        });
    
    }
    else{
        alert("Please fill in the amount");
    }
};

document.querySelector("#converter-button").addEventListener("click", convertCurrency);

