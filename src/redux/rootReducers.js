import { combineReducers } from "redux";
import { registerApiSliceReducer } from "./auth/slice";

const rootReducers = combineReducers({
  registerApi: registerApiSliceReducer,
});

export default rootReducers;
