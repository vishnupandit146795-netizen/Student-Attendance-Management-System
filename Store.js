
import { applyMiddleware, createStore } from "redux";
import RootReducer from "./RootReducer";
import { thunk } from "redux-thunk";

export const Store = createStore(RootReducer,applyMiddleware(thunk));