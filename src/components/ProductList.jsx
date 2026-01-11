import React, { useState, useEffect, useRef } from 'react'
import { HiPencil } from "react-icons/hi2";
import style from './productList.module.css'
import ProductPicker from './ProductPicker';
import { getProduct } from './api/api';
import { dragAndDrop } from "@formkit/drag-and-drop/react";
import { MdOutlineDragIndicator } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid'
import Variants from './Variants';

function ProductList() {
    // const [parent, productData, setProductData ] = useDragAndDrop([]);
    const parentRef = useRef(null)
    const [productData, setProductData] = useState([]);
    const [showPicker, setShowPicker] = useState(false);
    const [productPickerData, setProductPickerData] = useState([])
    const [selectedData, setSelectedData] = useState([])
    const [clickedBox, setClickedBox] = useState(null)



    useEffect(() => {
        getProductData();
    }, [])

    async function getProductData() {
        const result = await getProduct()
        setProductPickerData([...productPickerData, ...result])
    }

    function handleDiscount(id) {
        let newProd = productData.map((e, i) => {
            if (i === id) {
                e.discountBtnState = false;
            }
            return e;
        })

        setProductData([...newProd])
    }

    function handleRemoveDiscount(id) {
        let newProd = productData.map((e, i) => {
            if (i === id) {
                e.discountBtnState = true;
            }
            return e;
        })

        setProductData([...newProd])
    }

    function handlePencilState(id) {
        setShowPicker(true)
        setClickedBox(id)
        console.log("id", id);

    }

    function handleProductAdd() {
        let prevProd = productData;
        let newProd = {
            discountBtnState: true,
            id: "prod_" + uuidv4()
        }
        setProductData([...prevProd, newProd])
    }

    function handleRemoveProduct(el) {
        let newProd = productData.filter(i => i.id !== el.id);
        setProductData([...newProd])
    }
    function handleRemoveVariants(variant){
        let newProd = productData.map(el=>{
            if(variant.product_id == el.data.id){
                let vars = el.data.variants.filter(i=>i.id !== variant.id);
                return {...el, data:{...el.data,variants:[...vars]}}
            }
            return el;
        })

        setProductData(newProd);
    }
    useEffect(() => {
        if (selectedData.length) {
            console.log("selected", selectedData);

            const apiDataMap = new Map(
                productPickerData.map(item => [item.id, item])
            );

            const data = selectedData.map(selectedItem => {
                const fullProduct = apiDataMap.get(selectedItem.id);

                if (!fullProduct) return null;

                const selectedVariantIds = new Set(
                    selectedItem.variants.map(v => v.id)
                );

                return {
                    ...fullProduct,
                    variants: fullProduct.variants.filter(variant =>
                        selectedVariantIds.has(variant.id)
                    )
                };
            }).filter(Boolean);

            let newProductData = [];
            for (let i = 0; i < productData.length; i++) {
                if (productData[i].id !== clickedBox) {
                    newProductData.push(productData[i])
                } else {
                    data.forEach((e, i) => {
                        let newProd = {
                            discountBtnState: true,
                            id: i === 0 ? clickedBox : "prod_" + uuidv4(),
                            data: e
                        }
                        newProductData.push(newProd);
                    })
                }
            }            
            setProductData(newProductData);
        }

    }, [selectedData])
    useEffect(() => {
        const dnd = dragAndDrop({
            parent: parentRef.current,
            state: [productData, setProductData],
            config: {
                sortable: true
            }
        });

        return () => dnd && dnd.destroy();
    }, [productData])
    return (
        <div className={style.productListWrapper}>
            <h1 className={style.productListHeading}>Add Products</h1>
            <div className={style.productList}>
                <div className={style.productListTop}>
                    <p className={style.product}>Product</p>
                    <p className={style.discount}>Discount</p>
                </div>

                <div id="productListWrap" ref={parentRef} className={style.productListWrap}>
                    {
                        productData.map((el, index) => (
                            <div className={style.productListItem} key={el.id}>
                                <div className={style.productListItemTop}>
                                    <MdOutlineDragIndicator size={24} color='#7a7a7a' />
                                    <div className={style.inputWrapper}>
                                        <p className={style.number}>{index + 1}.</p>
                                        <div className={style.inputOutline}>
                                            <input type="text" name="selectProduct" className={style.selectProduct} placeholder="Select Product" disabled value={el.data?.title || ""} />
                                            <HiPencil className={style.pencilIcon} onClick={() => handlePencilState(el.id)} />
                                        </div>
                                    </div>
                                    {el.discountBtnState
                                        ?
                                        <button className={style.discountBtn} onClick={(event) => handleDiscount(index)}>Add Discount</button> :
                                        <div className={style.discountWrapper}>
                                            <input type="number" name="discountAmt" className={style.discountAmt} />
                                            <select name="discountType" className={style.discountType}>
                                                <option value="% off">% off</option>
                                                <option value="flat off">flat off</option>
                                            </select>
                                            <button className={style.cross} onClick={(event) => handleRemoveDiscount(index)}>x</button>
                                        </div>
                                    }
                                    {productData.length > 1 ? <button className={style.removeProduct} onClick={() => handleRemoveProduct(el)}>remove</button>: ""}
                                </div>
                                {el.data?.variants.length > 1 ?
                                    <Variants variants={el.data.variants} handleRemoveVariants={handleRemoveVariants}/> 
                                    : ""
                            }
                            </div>
                        ))
                    }
                </div>
            </div>

            <div className={style.addProductWrapper}>
                <button className={style.addProductBtn} onClick={handleProductAdd}>Add Product</button>
            </div>

            {
                showPicker ? <div className={style.overlay}><ProductPicker setShowPicker={setShowPicker} productPickerData={productPickerData} setProductPickerData={setProductPickerData} setSelectedData={setSelectedData} /></div> : ""
            }

        </div>
    )
}

export default ProductList