let cityName = document.querySelector("#city-name");
let countryName = document.querySelector("#country");
let temp = document.querySelector("#temp");
let tempMax = document.querySelector("#temp_max");
let tempMin = document.querySelector("#temp_min");
let feelsLike = document.querySelector("#feels_like");
let humidity = document.querySelector("#humidity");
let state = document.querySelector("#state");
let btn = document.querySelector("#btn");

let userCity = document.querySelector("#input");

// userCity.value = "Dhaka";

function getWeather(){

    if(!userCity.value){
        userCity.value = "Dhaka";
    }
    const apiKey = "e01f23c2b408976632047882a4da6e73";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${userCity.value}&units=metric&appid=${apiKey}`)
    // fetch(`https://api.openweathermap.org/data/2.5/forecast?q=Dhaka&units=metric&appid=${apiKey}`) //forecast api
    .then((res) =>{
        return res.json();
    }).then((data) =>{
        // console.log(data);

        fetch(`https://restcountries.com/v3.1/alpha/${data.sys.country}`)
        .then((res) =>{
            return res.json();
        }).then((data) =>{
            // console.log(data[0].name.common);
            countryName.textContent = data[0].name.common;
        })

        let temp_value;
        let feelsLike_value;
        let temp_max_value;
        let temp_min_value;

        if(data.main.temp - Math.floor(data.main.temp) >= 0.5 ){
            temp_value = Math.ceil(data.main.temp)
        }
        else{
            temp_value = Math.floor(data.main.temp);
        }
        temp.innerHTML = temp_value + "&deg;C" ;




        if(data.main.feels_like - Math.floor(data.main.feels_like) >= 0.5 ){
            feelsLike_value = Math.ceil(data.main.feels_like)
        }
        else{
            feelsLike_value = Math.floor(data.main.feels_like);
        }
        feelsLike.innerHTML =  feelsLike_value + "&deg;C";



        if(data.main.temp_max - Math.floor(data.main.temp_max) >= 0.5 ){
            temp_max_value = Math.ceil(data.main.temp_max);
        }
        else{
            temp_max_value = Math.floor(data.main.temp_max);
        }
        tempMax.innerHTML = temp_max_value + "&deg;C" ;




        if(data.main.temp_min - Math.floor(data.main.temp_min) >= 0.5 ){
            temp_min_value = Math.ceil(data.main.temp_min);
        }
        else{
            temp_min_value = Math.floor(data.main.temp_min);
        }
        tempMin.innerHTML = temp_min_value + "&deg;C" ;


        cityName.textContent = data.name;
        state.textContent = data.weather[0].main;
        humidity.textContent = data.main.humidity+"%";
        document.querySelector("#icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`
        
        
    })
}


getWeather();

btn.addEventListener("click", (e) =>{
    e.preventDefault();
    getWeather();
});

