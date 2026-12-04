import { dataPlantAjout , dataPlantDel} from "../script/api.js";
import { affichageDesCartes } from "../script/affichage.js";

export function ajouterDesCards(dataArray, data_targ) {
    let modal = document.querySelector('#modalForm')
    modal.showModal()
    const form = document.querySelector(".dataForm");
    console.log("etap0");
    
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        //ajout avec api in the json
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries())
        dataPlantAjout(data)
        affichageDesCartes(dataArray, data_targ)
        // console.log("Form submitted!", event.submitter);
    });
}
export function deletcard(dataArray, data_targ , event) {
    let id = event.currentTarget.getAttribute('name')
    dataPlantDel(id)
    affichageDesCartes(dataArray, data_targ)
}