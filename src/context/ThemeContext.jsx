import { createContext, useContext, useState } from "react";

const ThemeConetxt = createContext();

export const ThemeProvider = ({children}) => {
    const [theme, setTheme] = useState('light');

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    }

    return (
        <ThemeConetxt.Provider value={{theme, toggleTheme}}>
        {children}
        </ThemeConetxt.Provider>
    )

}

export const useTheme = () => {
    const context = useContext(ThemeConetxt);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}