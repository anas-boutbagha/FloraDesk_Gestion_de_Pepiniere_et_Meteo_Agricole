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
          <p class="font-bold tabular-nums border-b-2 border-[#825F87] text-[#825F87] text-lg rounded-b-lg">Price: <br> <span class="text-[#d5b00b] text-xl">${pltPrice} MAD</span></p>
          <span class="rounded-full px-2.5 py-1 text-md font-semibold  ${spanClass}">
            ${spanText}
          </span>
        </div>
      </div>
      <div class="flex justify-end mr-1.5 mb-1 gap-1.5">
                                <button data-id='${pltId}' data-action="modifier"
                                    class="mdfBtn btn-icon flex size-8 cursor-pointer justify-center items-center pb-0.5 rounded-lg border border-[#E8E2D8] bg-white text-sm text-[#626A67] transition hover:border-[#326437] hover:bg-green-400 hover:text-[#123B2C]"
                                    type="button" aria-label="Edit" id="plantEditBtn" data-action="edit"><svg xmlns="http://www.w3.org/2000/svg" width="33px" height="33px" viewBox="0 -0.5 25 25" fill="none">
<path fill-rule="evenodd" clip-rule="evenodd" d="M17.7 5.12758L19.266 6.37458C19.4172 6.51691 19.5025 6.71571 19.5013 6.92339C19.5002 7.13106 19.4128 7.32892 19.26 7.46958L18.07 8.89358L14.021 13.7226C13.9501 13.8037 13.8558 13.8607 13.751 13.8856L11.651 14.3616C11.3755 14.3754 11.1356 14.1751 11.1 13.9016V11.7436C11.1071 11.6395 11.149 11.5409 11.219 11.4636L15.193 6.97058L16.557 5.34158C16.8268 4.98786 17.3204 4.89545 17.7 5.12758Z" stroke="#000000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12.033 7.61865C12.4472 7.61865 12.783 7.28287 12.783 6.86865C12.783 6.45444 12.4472 6.11865 12.033 6.11865V7.61865ZM9.23301 6.86865V6.11865L9.23121 6.11865L9.23301 6.86865ZM5.50001 10.6187H6.25001L6.25001 10.617L5.50001 10.6187ZM5.50001 16.2437L6.25001 16.2453V16.2437H5.50001ZM9.23301 19.9937L9.23121 20.7437H9.23301V19.9937ZM14.833 19.9937V20.7437L14.8348 20.7437L14.833 19.9937ZM18.566 16.2437H17.816L17.816 16.2453L18.566 16.2437ZM19.316 12.4937C19.316 12.0794 18.9802 11.7437 18.566 11.7437C18.1518 11.7437 17.816 12.0794 17.816 12.4937H19.316ZM15.8863 6.68446C15.7282 6.30159 15.2897 6.11934 14.9068 6.2774C14.5239 6.43546 14.3417 6.87397 14.4998 7.25684L15.8863 6.68446ZM18.2319 9.62197C18.6363 9.53257 18.8917 9.13222 18.8023 8.72777C18.7129 8.32332 18.3126 8.06792 17.9081 8.15733L18.2319 9.62197ZM8.30001 16.4317C7.8858 16.4317 7.55001 16.7674 7.55001 17.1817C7.55001 17.5959 7.8858 17.9317 8.30001 17.9317V16.4317ZM15.767 17.9317C16.1812 17.9317 16.517 17.5959 16.517 17.1817C16.517 16.7674 16.1812 16.4317 15.767 16.4317V17.9317ZM12.033 6.11865H9.23301V7.61865H12.033V6.11865ZM9.23121 6.11865C6.75081 6.12461 4.7447 8.13986 4.75001 10.6203L6.25001 10.617C6.24647 8.96492 7.58269 7.62262 9.23481 7.61865L9.23121 6.11865ZM4.75001 10.6187V16.2437H6.25001V10.6187H4.75001ZM4.75001 16.242C4.7447 18.7224 6.75081 20.7377 9.23121 20.7437L9.23481 19.2437C7.58269 19.2397 6.24647 17.8974 6.25001 16.2453L4.75001 16.242ZM9.23301 20.7437H14.833V19.2437H9.23301V20.7437ZM14.8348 20.7437C17.3152 20.7377 19.3213 18.7224 19.316 16.242L17.816 16.2453C17.8195 17.8974 16.4833 19.2397 14.8312 19.2437L14.8348 20.7437ZM19.316 16.2437V12.4937H17.816V16.2437H19.316ZM14.4998 7.25684C14.6947 7.72897 15.0923 8.39815 15.6866 8.91521C16.2944 9.44412 17.1679 9.85718 18.2319 9.62197L17.9081 8.15733C17.4431 8.26012 17.0391 8.10369 16.6712 7.7836C16.2897 7.45165 16.0134 6.99233 15.8863 6.68446L14.4998 7.25684ZM8.30001 17.9317H15.767V16.4317H8.30001V17.9317Z" fill="#000000"/>
</svg></button>
                                <button data-id='${pltId}' data-action="supprimer"
                                    class="suppBtn btn-icon grid size-8 cursor-pointer place-items-center rounded-lg border border-[#E8E2D8] bg-white text-sm text-[#626A67] transition hover:border-[#B42318] hover:bg-[#FDECEA] hover:text-[#B42318]"
                                    type="button" aria-label="Delete" id="plantDltBtn" data-action="delete"><svg xmlns="http://www.w3.org/2000/svg" width="25px" height="25px" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="M12 10V17M8 10V17M19 9H22M19 14H22M19 19H21M16 6V16.2C16 17.8802 16 18.7202 15.673 19.362C15.3854 19.9265 14.9265 20.3854 14.362 20.673C13.7202 21 12.8802 21 11.2 21H8.8C7.11984 21 6.27976 21 5.63803 20.673C5.07354 20.3854 4.6146 19.9265 4.32698 19.362C4 18.7202 4 17.8802 4 16.2V6M2 6H18M14 6L13.7294 5.18807C13.4671 4.40125 13.3359 4.00784 13.0927 3.71698C12.8779 3.46013 12.6021 3.26132 12.2905 3.13878C11.9376 3 11.523 3 10.6936 3H9.30643C8.47705 3 8.06236 3 7.70951 3.13878C7.39792 3.26132 7.12208 3.46013 6.90729 3.71698C6.66405 4.00784 6.53292 4.40125 6.27064 5.18807L6 6" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg> </button>
      </div>
    </article>
        `
        data_target.innerHTML += templ
    }
    affichageDesPlantQuiSontPasEnStock(data_array)
}
