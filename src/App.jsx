import { useState } from 'react';
import './App.css'
import ProductList from './components/ProductList'
import DragFunctionality from './components/DragFunctionality';
import ProductPicker from './components/ProductPicker';

function App() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <ProductList/>
      {/* <ProductPicker/> */}

    </div>
  )
}

export default App
