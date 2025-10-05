// api key
const KEY = "290faaeb7d304404922183834250410";  

// run when button is clicked 
document.getElementById("getWeather").addEventListener("click", getWeather);

// fetch weather
async function getWeather() 
{
	const city = document.getElementById("city").value; // get selected city

	// build weather api
	const url = `https://api.weatherapi.com/v1/current.json?key=${KEY}&q=${city}`;

	// api call
	fetch(url)
    .then(response => response.json())
    .then(data => 
	{
    	// show results
		document.getElementById("temperature").textContent = Math.round(data.current.temp_c) + "°C";
		document.getElementById("condition").textContent = data.current.condition.text;
		document.getElementById("icon").src = "https:" + data.current.condition.icon;
		document.getElementById("icon").alt = data.current.condition.text;
    })

	// display error message on screen(condition: error fetching data)
	.catch(() => 
	{
  		document.getElementById("condition").textContent = "Error fetching data";
	});
}
