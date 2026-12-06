import { combineReducers } from "redux";
import { headerApiSliceReducer } from "./Header/slice";
import { sidebarApiSliceReducer } from "./Sidebar/slice";
import { customiseApiSliceReducer } from "./Customise/slice";

const rootReducers = combineReducers({
  headerApiSlice: headerApiSliceReducer,
  sidebarApiSlice: sidebarApiSliceReducer,
  customiseApiSlice: customiseApiSliceReducer,
});

export default rootReducers;
