import { useEffect, useRef, useState } from 'react';
import style from './productPicker.module.css'
import { AiFillPicture } from "react-icons/ai";



export default function ProductItems({ el ,  productSelect, setProductSelect }) {
    const [isParentChecked, setIsParentChecked] = useState(false);
    const [variants, setVariants] = useState([]);
    const checkboxRef = useRef();


    function handleVariantCheck(val, varEl){
        let newVars = variants.map(i=>{
            if(varEl.id === i.id){
                return {...i, isChecked:val};
            }
            return i;
        })
        let isAll = false, isSome= false, isNone= false;
        let checkedCount = 0;
        newVars.forEach(i=>{
            if (i.isChecked) {
                checkedCount++;
            }
        });

        if (checkedCount === 0) {
            isNone = true;
            setIsParentChecked(false);
            checkboxRef.current.indeterminate = false;
            removeSelectedData();
        }else if(checkedCount < newVars.length){
            isSome = true;
            checkboxRef.current.indeterminate = true;
            addSelectedData(newVars)
        }else if( checkedCount === newVars.length){
            checkboxRef.current.indeterminate = false;
            isAll = true;
            setIsParentChecked(isAll);
            addSelectedData(newVars)
        }
        setVariants(newVars);
    }

    function handleProductSelection(val){
        setIsParentChecked(val);
        
        let newVars = variants.map(i=>{
            return {...i, isChecked:val};
        })
        setVariants(newVars);
        if (val === true) {
            addSelectedData(newVars);
        }else{
            removeSelectedData();
        }
    }
    
    function addSelectedData(vars){
        let newData = productSelect.filter(i=> i.id !== el.id);
        let obj = {
            id:el.id,
            variants: vars.filter(v=>v.isChecked).map(v=>{return {id:v.id}})
        }
        setProductSelect([...newData, obj]);
    }

    function removeSelectedData(){
        setProductSelect(prev=>prev.filter(i=> i.id !== el.id))
    }
    
    useEffect(()=>{
            let variantOpts = variants.map(i=>({
                ...i,
                isChecked : isParentChecked
            }))
            setVariants(variantOpts);
    },[])

    useEffect(()=>{
        let variantOpts = el.variants.map(i=>({
            ...i,
            isChecked :false
        }))
        setVariants(variantOpts);
    },[el])


    return (
        <div className={style.productVariantsData} >
            <div className={style.productData}>
                <input type="checkbox" ref={checkboxRef} name="productcheckBox" className={style.productcheckBox} checked={isParentChecked} onChange={(e) => handleProductSelection(e.target.checked)} />
                {
                    el.image.src ? <img src={el.image.src} /> : <AiFillPicture className={style.fillPicture} />
                }
                <p className={style.productName}>{el.title}</p>
            </div>
            {variants.length > 0 && variants.map((vars, i) => {
                return (

                    <div className={style.variantsData} key={i}>
                        <div className={style.variantsDataTop}>
                            <input type="checkbox" name="variantcheckBox" className={style.variantcheckBox} checked={vars.isChecked} onChange={e=>handleVariantCheck(e.target.checked, vars)}/>
                            <p className={style.variantDetails}>{vars.title}</p>
                        </div>
                        <div className={style.variantsDataBottom}>

                            {
                                vars.inventory_quantity > 0 ? <p className={style.available}>{vars.inventory_quantity} available</p> : <p className={style.available}></p>
                            }

                            <p className={style.amt}>${vars.price}</p>
                        </div>
                    </div>
                )
            }
            )

            }
        </div>
    )
}