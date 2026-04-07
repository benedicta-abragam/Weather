# 🌤️ Weather App (React + Axios)

A simple Weather Application built using **React** that fetches real-time weather data using the **OpenWeatherMap API**. Users can enter a city name and get weather details like temperature, humidity, and description.

---

## 🚀 Features

* 🔍 Search weather by city name
* 🌡 Displays temperature
* ☁️ Shows weather condition (e.g., Clouds, Rain)
* 💧 Displays humidity
* 📝 Weather description
* ⚡ Fast API fetching using Axios
* 🎨 Simple and clean UI

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **API:** OpenWeatherMap API
* **HTTP Client:** Axios
* **Styling:** CSS

---

## 📂 Project Structure

```id="a1k9d2"
src/
│
├── App.jsx
├── main.jsx
├── weather.jsx
└── index.css
```

---

## ⚙️ How It Works

1. User enters a city name
2. Clicks on **"Get report"**
3. Axios sends a request to OpenWeatherMap API
4. API returns weather data
5. App displays:

   * City name
   * Temperature
   * Weather condition
   * Humidity
   * Description

---

## 📦 Installation & Setup

```bash id="p3k92m"
# Clone the repository
git clone https://github.com/your-username/weather-app.git

# Go to project folder
cd weather-app

# Install dependencies
npm install

# Run the app
npm run dev
```

---

## 🔑 API Configuration

This project uses **OpenWeatherMap API**.

Replace your API key in the code:

```js id="z7d8qp"
https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=YOUR_API_KEY
```

---

## ⚠️ Note

* Temperature is returned in **Kelvin by default**
  👉 You can convert it to Celsius:

```js id="c4l8vn"
settemp((usedata.data.main.temp - 273.15).toFixed(2) + " °C");
```

---

## 🧪 Future Improvements

* ❌ Show error message for invalid city
* 🌡 Convert temperature to Celsius properly
* 📍 Add current location detection
* ⏱ Add loading spinner
* 🎨 Improve UI design
* 💾 Save recent searches

---


## ⭐ Feedback

If you like this project, give it a ⭐ and share your feedback!

---
