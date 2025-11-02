import { configureStore } from "@reduxjs/toolkit";
import { MobilesReducer } from "./Mobiles/MobileReducer";

export const store = configureStore ({ reducer : MobilesReducer })