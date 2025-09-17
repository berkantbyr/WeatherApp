const input = document.querySelector("#input");
const form = document.querySelector(`form`);
const output = document.querySelector("#output");

const api = new API();


runEventList();

function runEventList() {
    form.addEventListener("submit", getInfo);

}


function getInfo(event) {
    event.preventDefault()
    const city = input.value.trim();



    api.getWeatherInfo(city)
        .then(data => {
        getDegree(data);
        })
        .catch(err => console.error(err.message));

}

function getDegree(data) {
    
    output.innerHTML = `
             <h1>${data.name}</h1>
             <h1>${Math.round(data.main.temp)}C°</h1>`;
}