
import { dragAndDrop } from "@formkit/drag-and-drop/react";
import { MdOutlineDragIndicator } from "react-icons/md";
import style from './productList.module.css'
import { useEffect, useRef, useState } from 'react';
import { IoIosArrowDown } from "react-icons/io";

export default function Variants({ variants, handleRemoveVariants }) {
    const varParentRef = useRef(null)
    const [view, setView] = useState(false);
    const [data, setData] = useState([]);

    function toggleVariantsView() {
        setView(!view)
    }

    useEffect(()=>{
        setData(variants)
    },[variants])

    useEffect(() => {
        const dnd = dragAndDrop({
            parent: varParentRef.current,
            state: [data, setData],
        });

        return () => dnd && dnd.destroy();
    }, [data])
    return (
        <div  className={style.productVariants}>
                <p id="no-drag" className={style.toggleVariants} onClick={toggleVariantsView}>Show Variants {<IoIosArrowDown className={style.downArrow}/>}</p>
            <div ref={varParentRef} className={style.productVariants}>
                {view && data.map(el => (
                    <div key={el.id} className={style.productVariantsItems}>
                        <MdOutlineDragIndicator size={25} color='#7a7a7a' />
                        <p className={style.variantTitle}>{el.title}</p>
                        <button className={style.cross} onClick={(event) => handleRemoveVariants(el)}>x</button>
                    </div>
                ))}

            </div>
        </div>
    )
}