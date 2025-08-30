import { createContext, useState } from 'react';


export const CounterContext = createContext(null);

//creating provide fot this context

export const CounterProvider = (props) =>{
    const [count,setCount] = useState(0);
    return(
        <CounterContext.Provider value={{count,setCount}}>
            {props.children}
        </CounterContext.Provider>    
    );
};
