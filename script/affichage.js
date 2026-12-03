import { calculeUnits, calculeValleur, calculeReference, calculeFamily } from '../script/kpi.js'
export function affichageDesKPI(data_array) {
    let referenceTarget = document.querySelector('.refer')
    let unitsTarget = document.querySelector('.units')
    let priceTarget = document.querySelector('.valeur')
    let familyTarget = document.querySelector('.family')
    referenceTarget.innerHTML = calculeReference(data_array) + ' Plant'
    unitsTarget.textContent = calculeUnits(data_array) + ' Unit'
    priceTarget.textContent = calculeValleur(data_array) + ' MAD'
    familyTarget.textContent = calculeFamily(data_array) + ' famille'
}



export function bergerMenu(brgr_menu, nav_menu, menu_div, logo_section, open, close) {
    nav_menu.classList.toggle('hidden')
    brgr_menu.classList.toggle('border-2')
    brgr_menu.classList.toggle('border-[#d5b00b]')
    menu_div.classList.toggle('justify-center')
    logo_section.classList.toggle('hidden')
    open.classList.toggle('hidden')
    close.classList.toggle('hidden')
}

function stockSpan(quantity) {
    if (quantity === 0) return ['bg-red-100 text-red-800', 'Rupture'];
    if (quantity <= 5) return ['bg-amber-100 text-amber-500', `${quantity} restants`];
    return ['bg-emerald-100 text-emerald-800', `${quantity} en stock`];
}
function stockAlert(quantity) {
    if (quantity === 0) return ['0'];
    if (quantity <= 5) return ['1'];
    return ['2'];
}
function affichageDesPlantQuiSontPasEnStock(data_array) {
    let marquee = document.querySelector('.marquee')
    marquee.innerHTML = ``
    affichageDesKPI(data_array)
    for (let i = 0; i < data_array.length; i++) {
        const quantity = data_array[i].quantity
        const plantName = data_array[i].name
        const state = stockAlert(quantity)
        if (state == 0) {
            marquee.innerHTML += `
            <div class="flex mr-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="15px"
      height="15px" viewBox="0 0 24 24" fill="red" class="mt-1.5">
      <path
        d="M2.20164 18.4695L10.1643 4.00506C10.9021 2.66498 13.0979 2.66498 13.8357 4.00506L21.7984 18.4695C22.4443 19.6428 21.4598 21 19.9627 21H4.0373C2.54022 21 1.55571 19.6428 2.20164 18.4695Z"
        stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 9V13" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 17.0195V17" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <p class="mr-0.5 ml-0.5 text-red-400">
     ${plantName} est hors stock
    </p>
    <svg xmlns="http://www.w3.org/2000/svg" width="15px"
      height="15px" viewBox="0 0 24 24" fill="red" class="mt-1.5">
      <path
        d="M2.20164 18.4695L10.1643 4.00506C10.9021 2.66498 13.0979 2.66498 13.8357 4.00506L21.7984 18.4695C22.4443 19.6428 21.4598 21 19.9627 21H4.0373C2.54022 21 1.55571 19.6428 2.20164 18.4695Z"
        stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 9V13" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 17.0195V17" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    </div>
    `
        }
        if (state == 1) {
            marquee.innerHTML += `
            <div class="flex mr-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="15px"
      height="15px" viewBox="0 0 24 24" fill="yellow" class="mt-1.5">
      <path
        d="M2.20164 18.4695L10.1643 4.00506C10.9021 2.66498 13.0979 2.66498 13.8357 4.00506L21.7984 18.4695C22.4443 19.6428 21.4598 21 19.9627 21H4.0373C2.54022 21 1.55571 19.6428 2.20164 18.4695Z"
        stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 9V13" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 17.0195V17" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    <p class="mr-0.5 ml-0.5 text-amber-300 font-light text-[15px] mt-0.5">
    Il ne reste que ${quantity} exemplaires du ${plantName}
    </p>
    <svg xmlns="http://www.w3.org/2000/svg" width="15px"
      height="15px" viewBox="0 0 24 24" fill="yellow" class="mt-1.5">
      <path
        d="M2.20164 18.4695L10.1643 4.00506C10.9021 2.66498 13.0979 2.66498 13.8357 4.00506L21.7984 18.4695C22.4443 19.6428 21.4598 21 19.9627 21H4.0373C2.54022 21 1.55571 19.6428 2.20164 18.4695Z"
        stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 9V13" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M12 17.0195V17" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
    </div>
    `
        }
    }

}
export function affichageDesCartes(data_array, data_target) {
    data_target.innerHTML = ""
    for (let elmnt = 0; elmnt < data_array.length; elmnt++) {
        const p = data_array[elmnt];
        let pltId = p.id
        let pltName = p.name
        let pltScientificName = p.scientificName
        let pltCategory = p.category
        let pltImage = p.image
        let pltExposition = p.exposition
        let pltWatering = p.watering
        let pltPrice = p.price
        let pltQuantity = p.quantity
        let [spanClass, spanText] = stockSpan(pltQuantity)

        let templ = `
        <article data-id="${pltId}"
             class="group flex flex-col mt-3 mr-2 overflow-hidden rounded-2xl border border-[#e4d6e7] bg-white shadow-sm transition hover:-translate-y-1.5 hover:shadow-md">

      <figure class="relative aspect-4/3 overflow-hidden bg-brand-tint">
        <img src="${pltImage}"
             alt="${pltName}" loading="lazy"
             class="size-full object-cover transition duration-300 group-hover:scale-105" />
        <span class="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand backdrop-blur">
          ${pltCategory}
        </span>
      </figure>

      <div class="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 class="text-lg font-bold text-[#825F87]">${pltName}</h3>
          <p class="text-sm italic text-zinc-500">${pltScientificName}</p>
        </div>

        <ul class="flex flex-wrap gap-2 text-xs font-medium text-brand-dark">
          <li class="flex items-center gap-1.5 rounded-full bg-brand-tint px-2.5 py-1 text-zinc-500">
            <svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="#825F87" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
            </svg>
            ${pltExposition}
          </li>
          <li class="flex items-center gap-1.5 rounded-full bg-brand-tint px-2.5 py-1 text-zinc-500">
            <svg class="size-3.5" viewBox="0 0 24 24" fill="none" stroke="#825F87" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3z"/>
            </svg>
            ${pltWatering}
          </li>
        </ul>

        <div class="mt-auto flex items-center justify-between border-t border-brand-line pt-3">
          <p class="text-xl font-bold tabular-nums border-b-2 border-[#825F87] rounded-b-lg">Price: ${pltPrice} MAD</p>
          <span class="rounded-full px-2.5 py-1 text-xs font-semibold  ${spanClass}">
            ${spanText}
          </span>
        </div>
      </div>
      <div class="w-full flex justify-between">
          <button class=" modifBtn ml-2.5 mb-2 btn btn-secondary md:btn-xs xl:btn-md text-[#825F87] bg-[#f5eff6] border-2 border-[#825F87]">Modifier</button>
          <button class=" delBtn mr-2.5 mb-2 btn btn-secondary md:btn-xs xl:btn-md text-[#825F87] bg-[#f5eff6] border-2 border-[#825F87]">Surprime</button>
      </div>
    </article>
        `
        data_target.innerHTML += templ
    }
    affichageDesPlantQuiSontPasEnStock(data_array)
}
