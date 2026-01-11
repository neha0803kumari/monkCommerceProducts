export async function getProduct() {
    const url = "https://stageapi.monkcommerce.app/task/products/search?"
    const search = "search=prod&page=1&limit=10"
    const res = await fetch(url + search, {
        headers: {
            "x-api-key": "72njgfa948d9aS7gs5",
        }
    })
    const result = await res.json();
    return result;

}


export async function getSelectedProduct(searchProduct=null, page=1) {
    let searchStr = searchProduct || "prod";
    const url = "https://stageapi.monkcommerce.app/task/products/search?"
    const search = `search=${searchStr}&page=${page}&limit=10`

    const res = await fetch(url + search, {
        headers: {
            "x-api-key": "72njgfa948d9aS7gs5",
        }
    })
    const result = await res.json();
    return result;
}