// 3rd-Party SDK 1 (DO NOT MODIFY)
class OpenWeatherSDK {
    fetchTempInKelvin(cityName) {
        console.log(`[OpenWeather] Fetching Kelvin temp for ${cityName}...`);
        return 303.15; // 30°C in Kelvin
    }
}

// 3rd-Party SDK 2 (DO NOT MODIFY)
class AccuWeatherSDK {
    getWeatherData(config) {
        console.log(`[AccuWeather] Fetching Fahrenheit temp for ${config.location}...`);
        return { tempF: 86 }; // 30°C in Fahrenheit
    }
}

//Create interface class
class IWeatherClass{
    showTemperature(){
        throw new Error("Not valid")
    }
}

class OpenWeatherSDKAdapter extends IWeatherClass{
      constructor(source){
        super()
        this.source=source
      }

      showTemperature(cityname){
        let data=this.source.fetchTempInKelvin(cityname)
        return data-273.15
      }
}

class AccuWeatherSDKAdapter extends IWeatherClass{
    constructor(source){
        super()
        this.source=source
    }
    showTemperature(cityname){
        let newCity={"location":cityname}
        let data=this.source.getWeatherData(newCity)
        return (data.tempF-32)*5/9
      }
}

// Problematic Client (Violates DIP, OCP, SRP)
class WeatherDashboard {
    constructor(data) {
        this.data=data
    }

    showWeather(city) {
        let celsius=this.data.showTemperature(city)
        console.log(`Current temperature in ${city}: ${celsius}°C\n`);
    }
}

// RUnning

//creating the receiver
let OpenSource=new OpenWeatherSDK()
let openAdapter=new OpenWeatherSDKAdapter(OpenSource)

let dashboard = new WeatherDashboard(openAdapter);
dashboard.showWeather("Gurugram");

let AccSource=new AccuWeatherSDK()
let AccAdapter=new AccuWeatherSDKAdapter(AccSource)

let dashboard2=new WeatherDashboard(AccAdapter)
dashboard2.showWeather("Patna")