
# React Weather App

## Overview

This is a modern weather application built with **React** and **Vite**. It allows users to search for real-time weather information for any city worldwide. The app fetches data from the OpenWeatherMap API and displays it in a visually appealing card format, including temperature, humidity, min/max temperatures, weather description, and a dynamic image and icon based on the weather conditions.

## Features

- **City Search:** Enter any city name to get current weather details.
- **Live Weather Data:** Fetches real-time weather data using OpenWeatherMap API.
- **Dynamic UI:** Weather cards update with relevant images and icons (hot, mild, cold, rain) based on temperature and humidity.
- **Error Handling:** Displays a friendly error message if the city is not found.
- **Material UI Integration:** Uses Material UI components for a clean, responsive design.
- **Default City:** Loads weather for London on initial launch.

## Tech Stack

- **React** (functional components, hooks)
- **Vite** (fast development/build tool)
- **Material UI** (MUI) for UI components and icons
- **Emotion** for styling
- **OpenWeatherMap API** for weather data

## Project Structure

```
weather-app/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx           # Main app entry
│   ├── WeatherApp.jsx    # Core weather app logic
│   ├── SearchBox.jsx     # City search input
│   ├── InfoBox.jsx       # Weather info card
│   ├── weatherService.jsx# API service for weather data
│   ├── theme.js          # MUI theme config
│   ├── assets/           # Images/icons
│   └── *.css             # Component styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## How It Works

1. **SearchBox**: User enters a city name and submits the form.
2. **weatherService**: Fetches weather data from OpenWeatherMap API.
3. **WeatherApp**: Manages state and passes data to InfoBox.
4. **InfoBox**: Displays weather details, image, and icon based on conditions.

## Getting Started

### Prerequisites
- Node.js and npm installed

### Installation
1. Clone the repository:
	 ```
	 git clone https://github.com/itsrohan2908/weather-site.git
	 cd weather-app
	 ```
2. Install dependencies:
	 ```
	 npm install
	 ```
3. Start the development server:
	 ```
	 npm run dev
	 ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Usage

- Enter a city name in the search box and click "Search".
- View weather details including temperature, humidity, min/max temps, and description.
- If the city is not found, an error message will be shown.

## API Reference

- [OpenWeatherMap API](https://openweathermap.org/current)
	- The app uses the `/weather` endpoint with metric units.

## Customization

- You can change the default city by editing the initial value in `WeatherApp.jsx`.
- To use your own OpenWeatherMap API key, update the `API_KEY` in `src/weatherService.jsx`.

## Deployment

- Build for production:
	```
	npm run build
	```
- Preview production build:
	```
	npm run preview
	```
- Deploy to GitHub Pages:
	```
	npm run deploy
	```

## License

This project is licensed under the MIT License.

## Author

- [itsrohan2908](https://github.com/itsrohan2908)
