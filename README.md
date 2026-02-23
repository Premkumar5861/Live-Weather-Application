

# 🌤️ Live Weather Application - React & React-Bootstrap

A real-time weather monitoring dashboard built with **React.js**. This application allows users to fetch up-to-the-minute weather data for any city worldwide using the OpenWeatherMap API. It features a responsive design and an intuitive UI to track temperature, humidity, and wind conditions.

## 🚀 Key Features

* **Global City Search:** Instantly get weather details by entering the city name.
* **Real-time API Integration:** Fetches live data including Temperature (Celsius), Humidity, Wind Speed, and Weather Conditions (Cloudy, Sunny, etc.).
* **Responsive Layout:** Built with **React-Bootstrap** for a mobile-friendly and professional appearance.
* **Dynamic Icons:** Displays weather-specific icons based on current conditions.
* **Loading States:** Implemented a smooth UI transition while fetching data from the server.

## 🛠️ Tech Stack

* **Frontend:** React.js (Functional Components & Hooks)
* **UI Framework:** React-Bootstrap (Grid System, Cards, Forms)
* **Styling:** CSS3 & Bootstrap 5
* **API:** OpenWeatherMap API (RESTful)
* **Icons:** Weather Icons / FontAwesome

## 📂 Project Structure

```text
src/
├── components/
│   ├── SearchBar.jsx    # City input handling
│   ├── WeatherCard.jsx  # Main dashboard displaying weather metrics
│   └── ErrorMessage.jsx # Component to handle invalid city names
├── App.js               # Logic for API fetching and state management
├── index.js             # Root rendering
└── App.css              # Custom styling for backgrounds & cards

```

## ⚙️ Installation & Local Setup

1. **Clone the Repository:**
```bash
git clone https://github.com/Premkumar5861/Live-Weather-Application.git

```


2. **Install Dependencies:**
```bash
npm install
# or if you are using React-Bootstrap
npm install react-bootstrap bootstrap

```


3. **Get your API Key:**
* Sign up at [OpenWeatherMap](https://openweathermap.org/).
* Generate your free API key.


4. **Run the Application:**
```bash
npm start

```



## 💡 Key Learnings

* **Asynchronous Programming:** Used `async/await` and `fetch` to handle real-time data from a third-party API.
* **Conditional Rendering:** Displaying weather data only when the search is successful and handling "City Not Found" errors.
* **State Management:** Using React `useState` to track input values and API responses effectively.

