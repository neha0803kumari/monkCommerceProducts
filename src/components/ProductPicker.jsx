import style from './productPicker.module.css'
import { TbSearch } from "react-icons/tb";
import { useState, useEffect } from 'react';
import { getProduct, getSelectedProduct } from './api/api';
import ProductItems from './productsItems';

const debounce = function (callback, time) {
    let timer;
    return (function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => callback(...args), time);
    })
}

function ProductPicker({ setShowPicker, productPickerData, setProductPickerData, setSelectedData }) {

    const [productSelect, setProductSelect] = useState([]);
    const [searchProduct, setSearchProduct] = useState('');
    const [currPage, setCurrPage] = useState(1);

    let debouncedSearchHandler = debounce(getSelectedProductData, 100);

    useEffect(() => {
        setCurrPage(1);
        setProductPickerData([]);
        debouncedSearchHandler(searchProduct, currPage)
    }, [searchProduct])

    async function getSelectedProductData(searchStr, page) {
        console.log(searchStr, page);
        const result = await getSelectedProduct(searchStr, page);
        setProductPickerData([...productPickerData, ...result])
    }

    async function handleInfiniteScroll(e) {
        try {
            let element = e.target;
            console.log("not end");
            if (Math.abs(element.scrollHeight - (element.scrollTop + element.clientHeight)) <= 20) {
                setCurrPage(prev => prev + 1);
                let res = await getSelectedProductData(searchProduct, currPage + 1);
                console.log(res);

            }

        } catch (error) {
            console.log(error);

        }
    }

    function handleAddBtn(){
        if (productSelect.length) {
            setSelectedData([...productSelect])
            setShowPicker(false)
        }
    }

    useEffect(()=>{
        console.log(productSelect);
        
    },[productSelect])

    const debouncedScrollHandler = debounce(handleInfiniteScroll, 100);

    return (
        <div className={style.productPickerWrapper}>
            <div className={style.pickerHeadingWrapper}>
                <h1 className={style.pickerHeading}>Select Products</h1>
                <button className={style.pickercross} onClick={() => setShowPicker(false)}>x</button>
            </div>
            <div className={style.searchProduct}>
                <div className={style.searchProductWrapper}>
                    <TbSearch className={style.search} />
                    <input type="text" name="searchProduct" className={style.searchProductInp} placeholder="Search Product" value={searchProduct} onChange={(event) => setSearchProduct(event.target.value)} />
                </div>
            </div>
            <div className={style.productDetails} onScroll={(e) => debouncedScrollHandler(e)}>
                {
                    productPickerData.length > 0 && productPickerData.map((el, i) => (
                        <ProductItems el={el} key={i + el.vendor + "_" + el.id} productSelect={productSelect} setProductSelect={setProductSelect} />
                    ))
                }
            </div>
            <div className={style.productPickerOptions}>


                <p className={style.productPickerOptionsTop}>
                    {productSelect.length} product selected
                </p>
                <div className={style.productPickerOptionsBottom}>
                    <button type="button" className={style.cancelBtn} onClick={() => setShowPicker(false)}>Cancel</button>
                    <button type="button" className={productSelect.length > 0 ? `${style.addBtn}  ${style.active}` : style.addBtn} onClick={handleAddBtn} disabled={productSelect.length === 0}>Add</button>
                </div>

            </div>
        </div>
    )
}

export default ProductPicker