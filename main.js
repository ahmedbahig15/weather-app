//Today variables
let todayName = document.getElementById("today_date_day_name");
let todayNumber = document.getElementById("today_date_day_number");
let todayMonth = document.getElementById("today_date_month");
let todayLocation = document.getElementById("today_location");
let todayTemp = document.getElementById("today_temp");
let todayConditionImg = document.getElementById("today_condition_img");
let todayConditionText = document.getElementById("today_condition_text");
let humidity = document.getElementById("humidity");
let wind = document.getElementById("wind");
let windDirection = document.getElementById("wind_direction");

//next data
let nextDay = document.getElementById("next_day_name");
let nextMaxTemp = document.getElementById("next_max_temp");
let nextMinTemp = document.getElementById("next_min_temp");
let nextConditionImg = document.getElementById("next_condition_img");
let nextConditionText = document.getElementById("next_condition_text");

//search input
let searchInput = document.getElementById("search");




//fetch API Data
async function getWeatherData(cityName){
    let weatherresponse = await fetch(`https://api.weatherapi.com/v1/current.json?key=f0052a4d5ffa442886f220908251209&q=${cityName}`)
    let weatherData = await weatherresponse.json()
    return weatherData
}

// display today Data
function displayTodayData(data){
    let todayDate = new Date()
    todayName.innerHTML = todayDate.toLocaleDateString("en-US",{weekday:"long"})
    todayNumber.innerHTML = todayDate.getDate()
    todayMonth.innerHTML = todayDate.toLocaleDateString("en-US",{month:"long"})
    todayLocation.innerHTML = data.location.name
    todayTemp.innerHTML = data.current.temp_c
    todayConditionImg.setAttribute("src",data.current.condition.icon)
    todayConditionText.innerHTML = data.current.condition.text
    humidity.innerHTML = data.current.humidity+"%"
    wind.innerHTML = data.current.wind_kph+"km/h"
    windDirection.innerHTML = data.current.wind_dir
}

function displayNextData(data){
    let forecastData = data.forecast.forecastData
    for(let i = 0 ; i < 2 ; i++){
        let nextDate = new Date(forecastData[i+1].date)
        nextDay[i].innerHTML = nextDate.toLocaleDateString("en-US",{weekday:"long"})
        nextMaxTemp[i].innerHTML = forecastData[i+1].day.maxtemp_c
        nextMinTemp[i].innerHTML = forecastData[i+1].day.mintemp_c
        nextConditionImg[i].setAttribute("src", forecastData[i+1].day.condition.icon)
        nextConditionText[i].innerHTML = forecastData[i+1].day.condition.text
    }
    
}

// start app
async function startApp(city="london"){
    let weatherData = await getWeatherData(city)
    if(!weatherData.error){

    displayTodayData(weatherData);
    displayNextData(weatherData);
}  
}
startApp()


searchInput.addEventListener("input",function(){
   startApp(searchInput.value) 
})