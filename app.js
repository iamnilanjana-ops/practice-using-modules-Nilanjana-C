// ------------------------------------------
// EXPLANATION SECTION (Required Deliverable)
// ------------------------------------------
/*
1. Purpose of package.json:
   - It stores the project information.
   - Keeps track of all dependencies so anyone can run `npm install`
     and recreate the same environment.
   - Helps manage versioning and scripts.

2. Why node_modules should NOT be in version control:
   - It is extremely large.
   - Everything inside can be regenerated from package.json.
   - Only dependencies should be listed—not the installed files.

3. How `npm install` reinstalls dependencies:
   - It reads package.json.
   - Downloads every dependency listed.
   - Important because team members can clone a project and run
     `npm install` to get all required modules.
*/

// ------------------------------------------
// ACTUAL APP CODE
// ------------------------------------------

const yargs = require("yargs/yargs");
const { hideBin } = require("yargs/helpers");
const chalk = require("chalk");

// Parse command line: --city="Boston"
const argv = yargs(hideBin(process.argv))
  .option("city", {
    alias: "c",
    type: "string",
    description: "City name to check weather",
    demandOption: true
  })
  .help()
  .argv;

// Simulated weather database
function getWeather(city) {
  const weatherData = {
    "New York": "Sunny, 25°C",
    "London": "Rainy, 12°C",
    "Kolkata": "Humid, 32°C",
    "Los Angeles": "Clear skies, 28°C",
    "Chicago": "Windy, 15°C"
  };

  return weatherData[city] || "Weather data not available for this city.";
}

// Fetch weather for user input
const cityName = argv.city;
const weather = getWeather(cityName);

// Styled output
console.log(
  chalk.green.bold("City: ") +
  chalk.yellow(cityName)
);

console.log(
  chalk.blue.bold("Weather: ") +
  chalk.magenta(weather)
);
