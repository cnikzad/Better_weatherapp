// http://api.weatherapi.com/v1/current.json?key=0aee6821b8304ed196b73401250311&q=London&aqi=no

const temperatureField = document.querySelector(".temp");
const locationField = document.querySelector(".time_location h3");
const dateandTimeField = document.querySelector(".time_location p");
const conditionField = document.querySelector(".condition p");
const searchField = document.querySelector(".search_area");
const form = document.querySelector(".form");

form.addEventListener('submit' , searchForLocation);

let targetlocation = "London";

const fetchResults = async (targetlocation) => {
    let url = `http://api.weatherapi.com/v1/current.json?key=0aee6821b8304ed196b73401250311&q=${targetlocation}&aqi=no`;

    const res = await fetch(url);
    const data = await res.json();
    console.log(data);

    let locationName = data.location.name;
    let time = data.location.localtime;
    let temp = data.current.temp_c;
    let condition = data.current.condition.text;

    updateDetails(temp, locationName, time, condition);
};

function updateDetails(temp, locationName, time, condition) {
    temperatureField.innerText = temp + "°C"
    locationField.innerText = locationName
    let splitDate = time.split(' ')[0];      
    let splitTime = time.split(' ')[1];      

    let localDate = new Date(time.replace(' ', 'T'));  


    let currentDay = getDayName(localDate.getDay());

    dateandTimeField.innerText = `${currentDay}, ${splitDate} ${splitTime}`;
    conditionField.innerText = condition;
}
function searchForLocation(e) {
    e.preventDefault();
    target = searchField.value;
    fetchResults(target);
}

fetchResults(targetlocation);

function getDayName(number){
    switch (number){
        case 0:
            return 'Sunday';
        case 1:
            return 'Monday';
        case 2:
            return 'Tuesday';
        case 3:
            return 'Wednesday';
        case 4:
            return 'Thursday';
        case 5:
            return 'Friday';
        case 6:
            return 'Saturday';
    }
}




