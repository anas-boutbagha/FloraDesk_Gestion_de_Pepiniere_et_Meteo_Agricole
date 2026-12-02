// importation des fonction au main
import { dataRetreaving } from "../script/api.js";
import { bergerMenu , affichageDesCartes } from "../script/affichage.js";

// declaration des variables globale et constente
let data = await dataRetreaving()
console.log(data);

let brgr_menu = document.querySelector('.brgr_menu')
let nav_menu = document.querySelector('.nav')
let menu_div = document.querySelector('.menu_div')
let open = document.querySelector('.open')
let close = document.querySelector('.close')
let data_targ = document.querySelector('.dataTarg')

// les listener 
brgr_menu.addEventListener('click', ()=>{
    bergerMenu(brgr_menu,nav_menu,menu_div,open,close)
})


// les fonction
affichageDesCartes(data,data_targ)