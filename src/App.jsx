import React, { useState } from "react";
// import CounterReducer from "./component15/CounterReducer";
// import Form from "./component16/Form";
// import Result from "./component16/Result";
// import {Routes,Route} from "react-router-dom"

import Temp_app from "./component_project/temperature_app/Temp_app.jsx";
import "./style.css"
import Option from "./component_project/Question_app/Option.jsx";
import ShopingList from "./component_project/Shoping_list_app/ShopingList.jsx";
import Movie from "./component_project/movie_app/Movie.jsx";
import Budget from "./component_project/Budget_app/Budget.jsx";
import Todo_app from "./component_project/Todo_app/Todo_app.jsx";


const App = () => {


    return <div className="h-screen w-full">
        {/* <Routes>
            <Route path="/" element={<Form/>} />
            <Route path="/result" element={<Result/>} />
        </Routes> */}

        {/* <Option/> */}

<Todo_app/>

    </div>
    }
export default App
