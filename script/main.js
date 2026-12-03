// forcing the page rendering strictly in light mode
document.documentElement.setAttribute('data-theme', 'light');

// importation des fonction au main
import { dataRetreaving } from "../script/api.js";
import { bergerMenu , affichageDesCartes } from "../script/affichage.js";
import { toolBare } from "../script/toolbar.js"

// declaration des variables globales et les constentes
let data = await dataRetreaving() //data tab

let brgr_menu = document.querySelector('.brgr_menu') //nav menu 
let nav_menu = document.querySelector('.nav')        //nav menu 
let menu_div = document.querySelector('.menu_div')   //nav menu 
let open = document.querySelector('.open')           //nav menu 
let close = document.querySelector('.close')         //nav menu 
let data_targ = document.querySelector('.dataTarg')  //nav menu  

let searchInput = document.querySelector('#plant_search') //toolbar elmnt  
let selecteCategory = document.querySelector('#filter')   //toolbar elmnt  
let selecteSort = document.querySelector('#sort')         //toolbar elmnt  

// les listeners
brgr_menu.addEventListener('click', ()=>{
    bergerMenu(brgr_menu,nav_menu,menu_div,open,close)
})
searchInput.addEventListener('input' , afterToolBareChange)      //toolbar listner  
selecteCategory.addEventListener('change' , afterToolBareChange) //toolbar listner  
selecteSort.addEventListener('change' , afterToolBareChange)     //toolbar listner  

// les fonctions
function afterToolBareChange(){
    affichageDesCartes(toolBare(data),data_targ)
}
affichageDesCartes(data,data_targ)