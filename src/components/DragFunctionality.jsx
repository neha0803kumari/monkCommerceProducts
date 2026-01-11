import { useState } from 'react';

function DragFunctionality() {
    let [source, setSource] = useState(["apple", "banana", "orange", "coconut"])
    let [destination, setDestination] = useState([])
    return (
        <>
            <div style={{ width: "45%", border: "1px solid", padding: "15px 10px" }}
                onDragEnter={e => console.log('onDragEnter')}
                onDragLeave={e => {
                    console.log('Drag Leave source');

                }}
                onDrop={e => {
                    e.preventDefault();
                    console.log('onDrop', e);
                    // e.dataTransfer.getData('text/plain')
                }}
            >
                {
                    source.map((el, i) => (
                        <span style={{ padding: "5px", border: "1px solid red", display: "block", margin: "5px" }} key={i} draggable={true}
                            onDragStart={e => {
                                console.log(e);
                                e.dataTransfer.setData('text/plain', el)
                            }}
                            onDragEnd={e => console.log(e)}>
                            {el}
                        </span>
                    ))
                }

            </div>

            <div
                style={{ width: "45%", border: "1px solid", padding: "15px 10px" }}
                onDragEnter={e => console.log('onDragEnter')}
                onDragLeave={e => console.log('onDragLeave')}
                onDrop={e => {
                    e.preventDefault();
                    console.log('onDrop');
                    // e.dataTransfer.getData('text/plain')
                }}
            >
                Destination
            </div>
        </>
    )
}

export default DragFunctionality;