export function calculeReference(data_array) {
    let cnt = data_array.length
    return cnt
}

export function calculeFamily(data_array) {
   let cnt = 0
   let arr = []
   let charARR = []
    for (let i = 0; i < data_array.length; i++) {
       charARR.push(data_array[i].scientificName.split(" ")[0]) 
    }
    for (let i = 0; i < charARR.length; i++) {
        let verif = 0
        for (let j = 0; j < arr.length; j++) {
            if (charARR[i] == arr[j]) {
                verif++
                console.log(charARR[i]);
                console.log(arr[j]); 
            }
        }
        if (verif == 0) {
            arr.push(charARR[i])
        }
    }
    
    cnt = arr.length
    return cnt
}
export function calculeUnits(data_array) {
    let cnt = 0
    for (let i = 0; i < data_array.length; i++) {
        let unitPerPlant = data_array[i].quantity
        cnt += unitPerPlant
        
    }
    return cnt
}
export function calculeValleur(data_array) {
    let cnt = 0
    for (let i = 0; i < data_array.length; i++) {
        let unitPerPlant = data_array[i].quantity
        let pricePerPlant = data_array[i].price
        cnt += pricePerPlant * unitPerPlant
        
    }
    return cnt
}