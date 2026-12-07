// forcing the page rendering strictly in light mode
document.documentElement.setAttribute('data-theme', 'light')
// axios inport
import axios from "https://cdn.jsdelivr.net/npm/axios@1.7.9/+esm";
// inports
import { bergerMenu } from "../script/affichage.js";

let brgr_menu = document.querySelector('.brgr_menu') //nav menu 
let nav_menu = document.querySelector('.nav')        //nav menu 
let menu_div = document.querySelector('.menu_div')   //nav menu 
let open = document.querySelector('.open')           //nav menu 
let close = document.querySelector('.close')         //nav menu 
brgr_menu.addEventListener('click', ()=>{
    bergerMenu(brgr_menu,nav_menu,menu_div,open,close)
})








const cities = [
  { id: 1, city: "casablanca", lat: 33.5992, long: -7.62 },
  { id: 2, city: "tangier", lat: 35.7767, long: -5.8039 },
  { id: 3, city: "fes", lat: 34.0433, long: -5.0033 },
  { id: 4, city: "marrakech", lat: 31.6295, long: -7.9811 },
  { id: 5, city: "sale", lat: 34.05, long: -6.8167 },
  { id: 6, city: "meknes", lat: 33.8833, long: -5.55 },
  { id: 7, city: "rabat", lat: 34.0211, long: -6.8414 },
  { id: 8, city: "agadir", lat: 30.4214, long: -9.5831 },
  { id: 9, city: "kenitra", lat: 34.25, long: -6.5833 },
  { id: 10, city: "oujda angad", lat: 34.6867, long: -1.9114 },
  { id: 11, city: "tetouan", lat: 35.5667, long: -5.3667 },
  { id: 12, city: "safi", lat: 32.2833, long: -9.2333 },
  { id: 13, city: "taourirt", lat: 34.41, long: -2.89 },
  { id: 14, city: "temara", lat: 33.9234, long: -6.9076 },
  { id: 15, city: "laayoune", lat: 27.15, long: -13.2 },
  { id: 16, city: "el jadid", lat: 33.2566, long: -8.5025 },
  { id: 17, city: "ait melloul", lat: 30.3342, long: -9.4972 },
  { id: 18, city: "beni mellal", lat: 32.3394, long: -6.3608 },
  { id: 19, city: "bouskoura", lat: 33.4489, long: -7.6486 },
  { id: 20, city: "tiznit", lat: 29.7, long: -9.7269 },
  { id: 21, city: "mohammedia", lat: 33.6833, long: -7.3833 },
  { id: 22, city: "kouribga", lat: 32.88, long: -6.9 },
  { id: 23, city: "settat", lat: 33.0023, long: -7.6198 },
  { id: 24, city: "barrechid", lat: 33.27, long: -7.5872 },
  { id: 25, city: "ad dakhla", lat: 23.7167, long: -15.95 },
  { id: 26, city: "nador", lat: 35.1667, long: -2.9333 },
  { id: 27, city: "taza", lat: 34.2144, long: -4.0088 },
  { id: 28, city: "inezgane", lat: 30.3658, long: -9.5381 },
  { id: 29, city: "larache", lat: 35.1833, long: -6.15 },
  { id: 30, city: "al khmissat", lat: 33.81, long: -6.06 },
  { id: 31, city: "guelmim", lat: 28.9833, long: -10.0667 },
  { id: 32, city: "ksar el kebir", lat: 35, long: -5.9 },
  { id: 33, city: "khenifra", lat: 32.93, long: -5.66 },
  { id: 34, city: "skhirate", lat: 33.85, long: -7.03 },
  { id: 35, city: "beni yakhlef", lat: 33.6555, long: -7.3221 },
  { id: 36, city: "sidi yahya zaer", lat: 33.7105, long: -6.8831 },
  { id: 37, city: "ben guerir", lat: 32.23, long: -7.95 },
  { id: 38, city: "ait ali", lat: 30.1739, long: -9.4881 },
  { id: 39, city: "my drarga", lat: 30.3805, long: -9.4763 },
  { id: 40, city: "lqoliaa", lat: 30.2942, long: -9.4544 },
  { id: 41, city: "el kelaa des srarhna", lat: 32.05, long: -7.4 },
  { id: 42, city: "moulay abdallah", lat: 33.1978, long: -8.5883 },
  { id: 43, city: "tiflet", lat: 33.9, long: -6.33 },
  { id: 44, city: "oulad teima", lat: 30.4, long: -9.21 },
  { id: 45, city: "berkane", lat: 34.9167, long: -2.3167 },
  { id: 46, city: "ain el aouda", lat: 33.8111, long: -6.7922 },
  { id: 47, city: "errachidia", lat: 31.9319, long: -4.4244 },
  { id: 48, city: "al Fqih ben calah", lat: 32.507, long: -6.6886 },
  { id: 49, city: "ad darwa", lat: 33.4167, long: -7.5333 },
  { id: 50, city: "martil", lat: 35.61, long: -5.27 },
  { id: 51, city: "sidi slimane", lat: 34.26, long: -5.93 },
  { id: 52, city: "oued zem", lat: 32.8619, long: -6.5711 },
  { id: 53, city: "sefrou", lat: 33.83, long: -4.83 },
  { id: 54, city: "taroudannt", lat: 30.4711, long: -8.8778 },
  { id: 55, city: "essaouira", lat: 31.513, long: -9.7687 },
  { id: 56, city: "azrou", lat: 33.4344, long: -5.2213 },
  { id: 57, city: "guercif", lat: 34.23, long: -3.36 },
  { id: 58, city: "warzat", lat: 30.9167, long: -6.9167 },
  { id: 59, city: "fnidq", lat: 35.8414, long: -5.3587 },
  { id: 60, city: "tan tan", lat: 28.4333, long: -11.1 },
  { id: 61, city: "sidi qacem", lat: 34.21, long: -5.7 },
  { id: 62, city: "mdiq", lat: 35.68, long: -5.32 },
  { id: 63, city: "youssoufia", lat: 32.25, long: -8.53 },
  { id: 64, city: "midalt", lat: 32.68, long: -4.74 },
  { id: 65, city: "ain harrouda", lat: 33.6372, long: -7.4483 },
  { id: 66, city: "souq sebt oulad nemma", lat: 32.3, long: -6.7 },
  { id: 67, city: "mehdya", lat: 34.2557, long: -6.6745 },
  { id: 68, city: "ouezzane", lat: 34.8, long: -5.6 },
  { id: 69, city: "semara", lat: 26.7394, long: -11.6703 },
  { id: 70, city: "ait ourir", lat: 31.5644, long: -7.6628 },
  { id: 71, city: "oulad tayeb", lat: 33.9598, long: -4.9954 },
  { id: 72, city: "tit mellil", lat: 33.5533, long: -7.4822 },
  { id: 73, city: "sidi bennour", lat: 32.655, long: -8.4292 },
  { id: 74, city: "temsia", lat: 30.3633, long: -9.4144 },
  { id: 75, city: "biougra", lat: 30.2144, long: -9.3708 },
  { id: 76, city: "al hoceima", lat: 35.2472, long: -3.9322 },
  { id: 77, city: "qasbat tadla", lat: 32.6, long: -6.26 },
  { id: 78, city: "aziylal", lat: 31.96, long: -6.56 },
  { id: 79, city: "boujad", lat: 32.7741, long: -6.3925 },
  { id: 80, city: "al aaroui", lat: 35.0104, long: -3.0073 },
  { id: 81, city: "mrirt", lat: 33.1654, long: -5.5634 },
  { id: 82, city: "tineghir", lat: 31.5147, long: -5.5328 },
  { id: 83, city: "bouknadel", lat: 34.1766, long: -6.6893 },
  { id: 84, city: "cabo bojador", lat: 26.1269, long: -14.4992 },
  { id: 85, city: "zagora", lat: 30.3316, long: -5.8376 },
  { id: 86, city: "azemmour", lat: 33.2833, long: -8.3333 },
  { id: 87, city: "el Hajeb", lat: 33.6928, long: -5.3711 },
  { id: 88, city: "jerada", lat: 34.31, long: -2.16 },
  { id: 89, city: "el Aioun", lat: 34.5726, long: -2.5127 },
  { id: 90, city: "tameslouht", lat: 31.5, long: -8.1 },
  { id: 91, city: "sidi yahia el gharb", lat: 34.3058, long: -6.3058 },
  { id: 92, city: "chichaoua", lat: 31.5333, long: -8.7667 },
  { id: 93, city: "al aattawia", lat: 31.83, long: -7.31 },
  { id: 94, city: "tabount", lat: 30.9014, long: -6.9217 },
  { id: 95, city: "zaio", lat: 34.9396, long: -2.7334 },
  { id: 96, city: "aguelmous", lat: 33.1324, long: -5.8366 },
  { id: 97, city: "asilah", lat: 35.4667, long: -6.0333 },
  { id: 98, city: "imzouren", lat: 35.1464, long: -3.8506 },
  { id: 99, city: "mediouna", lat: 33.4556, long: -7.5208 },
  { id: 100, city: "demnat", lat: 31.7311, long: -7.0361 },
  { id: 101, city: "ain Taoujdat", lat: 33.9333, long: -5.2167 },
  { id: 102, city: "sidi Smaiil", lat: 32.8167, long: -8.5 },
  { id: 103, city: "moulay bousselham", lat: 34.8786, long: -6.2933 },
  { id: 104, city: "mechraa bel ksiri", lat: 34.56, long: -5.95 },
  { id: 105, city: "souk et tnine jorf el mellah", lat: 34.4945, long: -5.5047 },
  { id: 106, city: "zeghanghane", lat: 35.1575, long: -3.0017 },
  { id: 107, city: "oulad barhil", lat: 30.6408, long: -8.475 },
  { id: 108, city: "bir jdid", lat: 33.3737, long: -8.0002 },
  { id: 109, city: "bou arfa", lat: 32.531, long: -1.9631 },
  { id: 110, city: "tahannawt", lat: 31.3514, long: -7.9508 },
  { id: 111, city: "arfoud", lat: 31.4361, long: -4.2328 },
  { id: 112, city: "tahla", lat: 34.05, long: -4.42 },
  { id: 113, city: "missour", lat: 33.05, long: -3.9908 },
  { id: 114, city: "sidi lmokhtar", lat: 31.57, long: -9.01 },
  { id: 115, city: "douar toulal", lat: 33.8951, long: -5.6021 },
  { id: 116, city: "oulad yaich", lat: 32.4167, long: -6.3333 },
  { id: 117, city: "zawyat ech cheikh", lat: 32.6541, long: -5.9214 },
  { id: 118, city: "imintanout", lat: 31.177, long: -8.8504 },
  { id: 119, city: "sebt gzoula", lat: 32.1219, long: -9.0889 },
  { id: 120, city: "tifariti", lat: 26.158, long: -10.567 }
];
const $ = (id) => document.getElementById(id)
const ICONS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  partly: '<circle cx="8.5" cy="8" r="3"/><path d="M8.5 2v1M2.5 8h1M4.3 3.8l.7.7M12.7 3.8l-.7.7"/><path d="M9 20a3.5 3.5 0 0 1-.4-7A5 5 0 0 1 18 14a3 3 0 0 1-.5 6z"/>',
  cloud: '<path d="M7 18a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 9.5 4.25 4.25 0 0 1 17.5 18z"/>',
  fog: '<path d="M4 8h16M3 12h18M5 16h14M8 20h8"/>',
  drizzle: '<path d="M7 14a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 5.5 4.25 4.25 0 0 1 17.5 14z"/><path d="M9 17v1M13 17v1M17 17v1M11 20v1M15 20v1"/>',
  rain: '<path d="M7 14a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 5.5 4.25 4.25 0 0 1 17.5 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
  snow: '<path d="M7 14a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 5.5 4.25 4.25 0 0 1 17.5 14z"/><path d="M8 18h.01M12 20h.01M16 18h.01M10 17h.01M14 17h.01"/>',
  storm: '<path d="M7 14a4 4 0 0 1-.5-7.97A6 6 0 0 1 18 5.5 4.25 4.25 0 0 1 17.5 14"/><path d="M12 12l-2 4h3l-2 5"/>'
}
const meteoSerchRegex = /^\p{L}[\p{L}\p{M} '’.-]{1,25}$/u
const icon = (key, size) =>
  `<svg viewBox="0 0 24 24" class="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[key]}</svg>`

const WMO = {
  0: ['Ciel dégagé', 'sun'], 1: ['Plutôt dégagé', 'sun'], 2: ['Partiellement nuageux', 'partly'], 3: ['Couvert', 'cloud'],
  45: ['Brouillard', 'fog'], 48: ['Brouillard givrant', 'fog'],
  51: ['Bruine légère', 'drizzle'], 53: ['Bruine', 'drizzle'], 55: ['Bruine dense', 'drizzle'],
  61: ['Pluie légère', 'rain'], 63: ['Pluie', 'rain'], 65: ['Forte pluie', 'rain'],
  71: ['Neige légère', 'snow'], 73: ['Neige', 'snow'], 75: ['Forte neige', 'snow'],
  80: ['Averses', 'rain'], 81: ['Averses fortes', 'rain'], 82: ['Averses violentes', 'storm'],
  95: ['Orage', 'storm'], 96: ['Orage et grêle', 'storm'], 99: ['Orage et grêle', 'storm']
}
const wmo = (code) => WMO[code] ?? ['Conditions variables', 'cloud']
let citySearchImput = document.querySelector('#city-input')
let menuMeteo = document.querySelector('.menuMeteo')
let meteoExitButton = document.querySelector('.meteoExitButton')
let btnMeteoSubmit = document.querySelector('.btnMeteoSubmit')
let lat = null
let long = null

// fetching the data
async function loadForecast(long, lat) {
  let theCity = document.querySelector('#city-input').value
  const METEO_URL = 'https://api.open-meteo.com/v1/forecast'
  showStatus('Chargement de la météo…')
    try {
    const { data } = await axios.get(METEO_URL, {
      params: {
        latitude: lat, longitude: long, timezone: 'auto', forecast_days: 7,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m',
        daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max'
      }
    })
    affichageDeResult({ name: theCity, country: "morocco" }, data)
  } catch (err) {
    console.error(err)
    showStatus('La météo n’a pas pu être chargée. Vérifiez votre connexion et réessayez.', true)
  }
  }
// search
function citySearch(city_data) {
  let selectedCityOpption = document.querySelector('#city-input').value.toLowerCase().trim()
  let theSelectedCity = cities.filter(city => selectedCityOpption === 'all' || city.city.trim().toLowerCase().includes(selectedCityOpption));
  return theSelectedCity
}

// afichage
function affichageDeResult(place = {}, data) {
  const c = data?.current, d = data?.daily
  const [label, nowIcon] = wmo(c?.weather_code)
  const fmtDay = new Intl.DateTimeFormat('fr-FR', { weekday: 'short', day: 'numeric' })
  //les conditions now
  document.querySelector('#city-name').textContent = [place.name, place.country].filter(Boolean).join(', ')
  document.querySelector('#today-date').textContent = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'full' }).format(new Date(c?.time))
  document.querySelector('#now-icon').innerHTML = icon(nowIcon, 'size-9')
  document.querySelector('#now-temp').textContent = Math.round(c.temperature_2m)
  document.querySelector('#now-label').textContent = label
  document.querySelector('#now-feels').textContent = `${Math.round(c.apparent_temperature)} °C`
  document.querySelector('#now-humidity').textContent = `${c.relative_humidity_2m} %`
  document.querySelector('#now-wind').textContent = `${Math.round(c.wind_speed_10m)} km/h`
  document.querySelector('#now-rain').textContent = `${c.precipitation} mm`

  //la conseil du jour
  const today = { max: d.temperature_2m_max[0], min: d.temperature_2m_min[0], rain: d.precipitation_sum[0] }
  const [level, text] = getAdvice(today, { wind: c.wind_speed_10m })
  document.querySelector('#advice').dataset.level = level
  document.querySelector('#advice-text').textContent = text

  //afich prévisions sur 7 jours
  document.querySelector('#forecast').innerHTML = d.time.map((t, i) => {
    const [lbl, key] = wmo(d.weather_code[i])
    const prob = d.precipitation_probability_max[i] ?? 0
    return `
      <li class="min-w-32 flex-1 snap-start rounded-2xl border border-brand-line bg-white p-3 text-center shadow-sm">
        <p class="text-sm font-semibold capitalize text-brand">${i === 0 ? 'Aujourd’hui' : fmtDay.format(new Date(t))}</p>
        <span class="mx-auto my-2 grid size-12 place-items-center rounded-full bg-brand-tint text-brand" role="img" aria-label="${lbl}">${icon(key, 'size-6')}</span>
        <p class="font-bold tabular-nums text-zinc-900">${Math.round(d.temperature_2m_max[i])}°
          <span class="font-normal text-zinc-500">${Math.round(d.temperature_2m_min[i])}°</span></p>
        <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-brand-tint" role="img" aria-label="${prob} % de risque de pluie">
          <div class="h-full rounded-full bg-brand" style="width:${prob}%"></div>
        </div>
        <p class="mt-1 text-xs text-zinc-600">${prob} % · ${d.precipitation_sum[i]} mm</p>
      </li>`
  }).join('')

  document.querySelector('#status').classList.add('hidden')
  document.querySelector('#result').classList.remove('hidden')
}
function afichageMeteoMenu(arrayOfsearchedCities) {
  let meteoMenu = document.querySelector('.menuMeteo')
  meteoMenu.innerHTML = ''
  for (let i = 0; i < arrayOfsearchedCities.length; i++) {
    let temp = `<li>
    <a
    id="${arrayOfsearchedCities[i].id}"
      class="block cityExample rounded-lg px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-700"
    >
      ${arrayOfsearchedCities[i].city}
    </a>
  </li>  `
    meteoMenu.innerHTML += temp
  }
}
function showStatus(message, isError = false) {
    const status = document.querySelector('#status')
    status.textContent = message
    status.classList.remove('hidden')
    status.classList.toggle('text-red-700', isError)
    status.classList.toggle('border-red-300', isError)
    status.classList.toggle('text-zinc-600', !isError)
    status.classList.toggle('border-brand-line', !isError)
    let result = document.querySelector('#result')
    result.classList.add('hidden')

}
function getAdvice(day, now) {
    if (day.min <= 3) return ['alert', 'Risque de gel cette nuit. Rentrez les succulentes et les plantes d’intérieur, et protégez les jeunes arbres fruitiers avec un voile.']
    if (day.rain >= 5) return ['info', 'Pluie suffisante aujourd’hui. N’arrosez pas, et vérifiez que l’eau s’évacue bien des pots et des bacs.']
    if (day.max >= 35) return ['alert', 'Forte chaleur. Arrosez tôt le matin ou en fin de journée, et ombrez les plantes les plus fragiles.']
    if (now.wind >= 40) return ['warn', 'Vent fort. Fixez les tuteurs et mettez les plantes hautes à l’abri.']
    if (day.max >= 28) return ['warn', 'Journée chaude. Surveillez les plantes à arrosage fréquent, comme la menthe et le basilic.']
    return ['info', 'Conditions normales. Suivez le rythme d’arrosage indiqué sur chaque fiche plante.']
  }
//event listners


meteoExitButton.addEventListener('click', (e) => {
  e.preventDefault()
  menuMeteo.classList.add('hidden')
})
// geting the x and y for the meteo data fetch
citySearchImput.addEventListener('input', () => {

  if (citySearch(cities).length == 0) {
    showStatus("entrez-vous un nom de ville valable", true)
    menuMeteo.classList.add('hidden')
    return
  }
  if (citySearch(cities).length != 0) {
    afichageMeteoMenu(citySearch(cities))
    menuMeteo.classList.remove('hidden')
  }
  let ids = document.querySelectorAll('.cityExample')
  for (let i = 0; i < ids.length; i++) {
    ids[i].parentElement.addEventListener('click', (e) => {

      citySearchImput.value = ids[i].textContent
      menuMeteo.classList.add('hidden')

      let indexOfTheCity = ids[i].getAttribute('id') - 1
      long = cities[indexOfTheCity].long
      lat = cities[indexOfTheCity].lat




    })
  }
})
citySearchImput.addEventListener('focusin', () => {
  afichageMeteoMenu(citySearch(cities))
  menuMeteo.classList.remove('hidden')
  let ids = document.querySelectorAll('.cityExample')
  for (let i = 0; i < ids.length; i++) {
    ids[i].parentElement.addEventListener('click', (e) => {

      citySearchImput.value = ids[i].textContent
      menuMeteo.classList.add('hidden')

      let indexOfTheCity = ids[i].getAttribute('id') - 1
      long = cities[indexOfTheCity].long
      lat = cities[indexOfTheCity].lat
      console.log(loadForecast(long, lat));
      affichageDeResult(loadForecast(long, lat))



    })
  }
})
// showing the meteo result
btnMeteoSubmit.addEventListener('click', (e) => {
  e.preventDefault();
  if (citySearchImput.value == '') {
    showStatus("vous voudrait choisir une ville", true)
    return
  }
  let meteoData = loadForecast(long, lat)
  console.log(meteoData);

})






