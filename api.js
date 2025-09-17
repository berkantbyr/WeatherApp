class API {

    constructor() {
        this.url = "https://api.openweathermap.org/data/2.5/weather?q=";
        this.key = "yourApıKey";
    }


    getWeatherInfo(city) {
        return fetch(`${this.url}${city}&appid=${this.key}&units=metric&lang=tr`)
        .then(response => {
            if(!response.ok){
                throw new Error(`API hatası: ${response.status}`);
            }
            return response.json();
        });
    }
}