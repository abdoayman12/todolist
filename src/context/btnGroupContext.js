import { createContext, useReducer, useContext } from "react";
import btnGroupReducer from "../reducer/btnGroupReducer";

let BNTGroupContext = createContext('');

const BTNGroupProvider = ({children}) => {
    const [btnReducer, dispathBtnReducer] = useReducer(btnGroupReducer, "All");
    return(
        <BNTGroupContext.Provider value={{
            btn: btnReducer,
            dispathBTN: dispathBtnReducer,
        }}>
            {children}
        </BNTGroupContext.Provider>
    )
}
export let useBTNGroup = () => useContext(BNTGroupContext);
export default BTNGroupProvider;