const apiKey = 'f236c9dc810a66f7e9d007eb2eab24dc'; // مفتاح API من OpenWeather

const weatherForm = document.getElementById('weatherForm');
const cityInput = document.getElementById('cityInput');
const weatherInfo = document.getElementById('weather_Info');

weatherForm.addEventListener('submit', async (event) => {
  event.preventDefault(); // منع إعادة تحميل الصفحة

  const city = cityInput.value.trim();

  if (!city) {
    weatherInfo.innerHTML = "<h3> يرجى إدخال اسم المدينة. </h3>";
    return;
  }

  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);

    if (response.ok) {
      const data = await response.json();

      const temperature = Math.floor(data.main.temp);
      const humidity = data.main.humidity;

      weatherInfo.innerHTML = `
        <h3> الطقس في ${data.name}: </h3>
        <p> درجة الحرارة: ${temperature}°C </p>
        <p> الرطوبة: ${humidity}% </p>`;
    } else {
      weatherInfo.innerHTML = "<h3> لم يتم العثور على المدينة أو حدث خطأ. </h3>";
    }
  } catch (error) {
    console.error("خطأ:", error);
    weatherInfo.innerHTML = "<h3> حدث خطأ أثناء جلب البيانات. </h3>";
  }
});
