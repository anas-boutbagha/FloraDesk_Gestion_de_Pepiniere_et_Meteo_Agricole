// forcing the page rendering strictly in light mode
document.documentElement.setAttribute('data-theme', 'light');

// importation des fonction au main
import { dataRetreaving } from "../script/api.js";
import { bergerMenu , affichageDesCartes } from "../script/affichage.js";
import { toolBare } from "../script/toolbar.js"
import { ajouterDesCards , deletcard , modifcard } from "../script/crud.js";
import Swal from "https://cdn.jsdelivr.net/npm/sweetalert2@11/+esm"


// declaration des variables globales et les constentes
let data = await dataRetreaving() //data tab

let brgr_menu = document.querySelector('.brgr_menu') //nav menu 
let nav_menu = document.querySelector('.nav')        //nav menu 
let menu_div = document.querySelector('.menu_div')   //nav menu 
let open = document.querySelector('.open')           //nav menu 
let close = document.querySelector('.close')         //nav menu 
let data_targ = document.querySelector('.dataTarg')  //nav menu 

affichageDesCartes(data,data_targ) 

let searchInput = document.querySelector('#plant_search') //toolbar elmnt  
let selecteCategory = document.querySelector('#filter')   //toolbar elmnt  
let selecteSort = document.querySelector('#sort')         //toolbar elmnt 
let suppBtn = document.querySelectorAll('.suppBtn')
let modifBtn = document.querySelectorAll('.mdfBtn')
let ajoutBtn = document.querySelector('#ajoutBtn')

// les listeners
brgr_menu.addEventListener('click', ()=>{
    bergerMenu(brgr_menu,nav_menu,menu_div,open,close)
})
searchInput.addEventListener('input' , afterToolBareChange)      //toolbar listner  
selecteCategory.addEventListener('change' , afterToolBareChange) //toolbar listner  
selecteSort.addEventListener('change' , afterToolBareChange)     //toolbar listner  
 
ajoutBtn.addEventListener('click', ()=>{
    ajouterDesCards( data,data_targ )
})   
function confirmDelete() {

}
data_targ.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action]')
  if (!btn) return                                     
  e.stopPropagation()                                  
  const id = btn.closest('[data-id]').dataset.id

  if (btn.dataset.action === 'supprimer') {
  const result = await Swal.fire({
    icon: 'warning',
    title: 'Supprimer cet article ?',
    text: 'Cette action est irréversible.',
    showCancelButton: true,
    confirmButtonText: 'Supprimer',
    cancelButtonText: 'Annuler',
    confirmButtonColor: '#85607F',
    showCloseButton: true
  })

  if (result.isConfirmed) {
    deletcard(data, data_targ, id)
  }
  } else if (btn.dataset.action == 'modifier') {
    
    modifcard(data , data_targ , id)                               
  }
})
// les fonctions
function afterToolBareChange(){
    affichageDesCartes(toolBare(data),data_targ)
}


