function sort(data_array) {
    let selectedSortOpption = document.querySelector('#sort').value
    const sorters = {
        all: (a, b) => 1,
        name_asc: (a, b) => a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }),
        name_desc: (a, b) => b.name.localeCompare(a.name, 'fr', { sensitivity: 'base' }),
        price_asc: (a, b) => a.price - b.price,
        price_desc: (a, b) => b.price - a.price,
        qty_asc: (a, b) => a.quantity - b.quantity,
        qty_desc: (a, b) => b.quantity - a.quantity
    };
    function sortPlants(data_array, mode) {
        const fn = sorters[mode] ?? sorters.name_asc;
        return [...data_array].sort(fn);
    }
   return sortPlants(data_array, selectedSortOpption)
}
function filter(data_array) {
  let selectedCategoryOpption = document.querySelector('#filter').value;
  return data_array.filter(plant => selectedCategoryOpption === 'all' || plant.category === selectedCategoryOpption);
}
function lifeSearch(data_array) {
    let selectedSearchInput = document.querySelector('#plant_search').value
    selectedSearchInput = selectedSearchInput.trim().toLowerCase()
    let filterd_data = data_array.filter((plant)=> selectedSearchInput === "" || plant.name.trim().toLowerCase().includes(selectedSearchInput) || plant.scientificName.trim().toLowerCase().includes(selectedSearchInput))
    return filterd_data
}
export function toolBare(data_array) {
     return lifeSearch(filter(sort(data_array)))
}