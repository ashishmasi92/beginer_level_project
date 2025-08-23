import { createSlice, asyncThunkCreator } from "@reduxjs/toolkit";
import axios from "axios";



let initialState = {
    loading: false,
    data: [],
    error: ""
}



const moviesSlice = createSlice({
    name: "fetch_movie",
    initialState,
    reducers: {
        pending: (state, action) => {
            state.loading = true
        },
        fulfilled: (state, action) => {
            state.loading = false
            state.data = action.payload
            state.error = ""
        },
        rejected: (state, action) => {
            state.loading = false
            state.data = []
            state.error = action.payload
        }
    },
    //     extraReducers:(builder)=>{

    //         builder.addCase("pending",(state,action)=>{
    // state.loading=true
    //         }),
    //         builder.addCase("fulfilled",(state,action)=>{
    //             state.loading= false
    //             state.data=action.payload
    //             state.error=""
    //         }),
    //         builder.addCase("rejected",(state,action)=>{
    //             state.loading= false
    //             state.data=[]
    //             state.error=action.payload || action.error.message
    //         })

    //     }
})




export const { pending, fulfilled, rejected } = moviesSlice.actions

const movieReducer = moviesSlice.reducer

export function fetchD(search="star wars") {


    return async (dispatch) => {

        try {
            dispatch(pending())
            let response = await axios("http://www.omdbapi.com", {
                params: {
                    s: search,
                    apikey: "bf0bf0ef"
                }
            })


            dispatch(fulfilled(response.data))


        } catch (error) {
            dispatch(rejected())
        }

    }

}


export default movieReducer
