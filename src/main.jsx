import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./component_project/Todo_app/redux/app/store.js"


createRoot(document.getElementById("root")).render(
    <BrowserRouter>
            <Provider store={store}>
            <App />

            </Provider>
   
    </BrowserRouter>
)





// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
