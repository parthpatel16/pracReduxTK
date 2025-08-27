import { configureStore } from "@reduxjs/toolkit"
import themeReducer from '../features/themeReducer'
import authReducer from '../features/authReducer'

export const store = configureStore({
    reducer: {
        theme: themeReducer,
        auth: authReducer
    },
})