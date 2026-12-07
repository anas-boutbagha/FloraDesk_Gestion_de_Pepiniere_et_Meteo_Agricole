import { dataPlantAjout, dataPlantDel, dataPlantmodif } from "../script/api.js";
import { affichageDesCartes } from "../script/affichage.js";
import Swal from "https://cdn.jsdelivr.net/npm/sweetalert2@11/+esm"

export function ajouterDesCards(dataArray, data_targ) {
    let modal = document.querySelector('#modalForm')
    modal.showModal()
    const form = document.querySelector(".dataForm");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let nameInput = document.querySelector('.nameInput')
        let scientificNameInput = document.querySelector('.scientificNameInput')
        let categoryInput = document.querySelector('.categoryInput')
        let expositionInput = document.querySelector('.expositionInput')
        let wateringInput = document.querySelector('.wateringInput')
        let quantityInput = document.querySelector('.quantityInput')
        let priceInput = document.querySelector('.priceInput')
        let imageInput = document.querySelector('.imageInput')

        let nameRegex = /^\p{L}[\p{L}\p{M}0-9 '’.-]{1,25}$/u
        let priceRegex = /^(?:0|[1-9]\d{0,5})(?:[.,]\d{1,2})?$/
        let quantityRegex = /^(?:0|[1-9]\d{0,5})$/
        let imageRegex = /^https?:\/\/[^\s/$.?#][^\s]*$/i

        if (!nameRegex.test(nameInput.value) || nameInput.value == "") {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'nome non valide',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>Nom : 2 à 50 caractères (lettres, chiffres, espaces, tirets, apostrophes).</li>
           </ul>`,
                confirmButtonText: 'Corriger',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (!nameRegex.test(scientificNameInput.value) || scientificNameInput.value == '') {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'scientifique nome non valide',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>Nom scientifique : genre avec majuscule puis espèce en minuscules (ex. Mentha spicata).</li>
           </ul>`,
                confirmButtonText: 'Corriger',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (categoryInput.value == "all") {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'catégorie non choisie',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
            Choisissez une catégorie de la liste
            </li>
           </ul>`,
                confirmButtonText: 'Choisir',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (expositionInput.value == "all") {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'exposition non choisie',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
            Choisissez une exposition de la liste.
            </li>
           </ul>`,
                confirmButtonText: 'Choisir',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (wateringInput.value == "all") {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'fréquence non choisie',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
            Choisissez une fréquence d'arrosage de la liste.
            </li>
           </ul>`,
                confirmButtonText: 'Choisir',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (!priceRegex.test(priceInput.value) || priceInput.value == '') {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'price non valide',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
              Prix : un nombre avec 2 décimales au maximum (ex. 15 ou 15,50).
            </li>
           </ul>`,
                confirmButtonText: 'Corriger',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (!quantityRegex.test(quantityInput.value) || quantityInput.value == '') {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'quantitée non valide',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
           quantity: un nombre entier positif ou nul, sans zéro au début.
            </li>
           </ul>`,
                confirmButtonText: 'Corriger',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (!imageRegex.test(imageInput.value) || imageInput.value == '') {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'image url non valide',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
                Image : une adresse commençant par http:// ou https://.
            </li>
           </ul>`,
                confirmButtonText: 'Corriger',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        modal.close()
        Swal.fire({
            icon: 'success',
            title: 'Success',
            html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
                carte est ajoutée avec success
            </li>
           </ul>`,
            confirmButtonText: 'done',
            confirmButtonColor: '#85607F'
        })
        document.querySelector('.swal2-confirm').addEventListener('click', (e) => {
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries())
            dataPlantAjout(data)
            affichageDesCartes(dataArray, data_targ)
        })
    });
}
export function deletcard(dataArray, data_targ, id) {
    console.log(id);
    
        dataPlantDel(id)
        affichageDesCartes(dataArray, data_targ)

}
export function modifcard(dataArray, data_targ , id) {
    
    let theElementDisplayed = dataArray.find(element => (element.id === id))

    let nameInput = document.querySelector('.nameInput')
    let scientificNameInput = document.querySelector('.scientificNameInput')
    let categoryInput = document.querySelector('.categoryInput')
    let expositionInput = document.querySelector('.expositionInput')
    let wateringInput = document.querySelector('.wateringInput')
    let quantityInput = document.querySelector('.quantityInput')
    let priceInput = document.querySelector('.priceInput')
    let imageInput = document.querySelector('.imageInput')

    let nameRegex = /^\p{L}[\p{L}\p{M}0-9 '’.-]{1,25}$/u
    let priceRegex = /^(?:0|[1-9]\d{0,5})(?:[.,]\d{1,2})?$/
    let quantityRegex = /^(?:0|[1-9]\d{0,5})$/
    let imageRegex = /^https?:\/\/[^\s/$.?#][^\s]*$/i

    nameInput.value = theElementDisplayed.name
    scientificNameInput.value = theElementDisplayed.scientificName
    categoryInput.value = theElementDisplayed.category
    expositionInput.value = theElementDisplayed.exposition
    wateringInput.value = theElementDisplayed.watering
    quantityInput.value = theElementDisplayed.quantity
    priceInput.value = theElementDisplayed.price
    imageInput.value = theElementDisplayed.image

    let modal = document.querySelector('#modalForm')
    modal.showModal()
    const form = document.querySelector(".dataForm");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!nameRegex.test(nameInput.value) || nameInput.value == "") {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'nome non valide',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>Nom : 2 à 50 caractères (lettres, chiffres, espaces, tirets, apostrophes).</li>
           </ul>`,
                confirmButtonText: 'Corriger',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (!nameRegex.test(scientificNameInput.value) || scientificNameInput.value == '') {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'scientifique nome non valide',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>Nom scientifique : genre avec majuscule puis espèce en minuscules (ex. Mentha spicata).</li>
           </ul>`,
                confirmButtonText: 'Corriger',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (categoryInput.value == "all") {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'catégorie non choisie',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
            Choisissez une catégorie de la liste
            </li>
           </ul>`,
                confirmButtonText: 'Choisir',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (expositionInput.value == "all") {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'exposition non choisie',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
            Choisissez une exposition de la liste.
            </li>
           </ul>`,
                confirmButtonText: 'Choisir',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (wateringInput.value == "all") {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'fréquence non choisie',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
            Choisissez une fréquence d'arrosage de la liste.
            </li>
           </ul>`,
                confirmButtonText: 'Choisir',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (!priceRegex.test(priceInput.value) || priceInput.value == '') {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'price non valide',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
              Prix : un nombre avec 2 décimales au maximum (ex. 15 ou 15,50).
            </li>
           </ul>`,
                confirmButtonText: 'Corriger',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (!quantityRegex.test(quantityInput.value) || quantityInput.value == '') {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'quantitée non valide',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
           quantity: un nombre entier positif ou nul, sans zéro au début.
            </li>
           </ul>`,
                confirmButtonText: 'Corriger',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        if (!imageRegex.test(imageInput.value) || imageInput.value == '') {
            modal.close()
            Swal.fire({
                icon: 'error',
                title: 'image url non valide',
                html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
                Image : une adresse commençant par http:// ou https://.
            </li>
           </ul>`,
                confirmButtonText: 'Corriger',
                confirmButtonColor: '#85607F'
            }).then(() => document.querySelector('.nameInput')?.focus())
            let swal2confirm = document.querySelector('.swal2-confirm')
            swal2confirm.addEventListener('click', (e) => {
                e.preventDefault()
                modal.showModal()
            })
            return
        }
        //ajout avec api in the json
        modal.close()
        Swal.fire({
            icon: 'success',
            title: 'Success',
            html: `<ul style="text-align:left;padding-left:1.2rem;list-style:disc">
            <li>
                carte est modifiée avec success
            </li>
           </ul>`,
            confirmButtonText: 'done',
            confirmButtonColor: '#85607F'
        })
        document.querySelector('.swal2-confirm').addEventListener('click', (e) => {
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries())
            dataPlantmodif(data, id)
            affichageDesCartes(dataArray, data_targ)
        })

    });



}