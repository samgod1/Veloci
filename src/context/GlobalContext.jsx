import { useState, useRef, createContext } from "react";

import { typingText } from "../contants";

export const GlobalContext = createContext();

const GlobalContextProvider = ({ children }) => {
    const [text, setText] = useState(
        typingText[Math.floor(Math.random() * (typingText.length - 1))],
    );
    const [userInput, setUserInput] = useState("");
    const [userInputCheck, setUserInputCheck] = useState([]);
    const [isInputBlur, setIsInputBlur] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [hasFinished, setHasFinished] = useState(false);
    const [startingTime, setStartingTime] = useState(30);
    const [timer, setTimer] = useState(startingTime);
    const [wpm, setWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(0);
    const [positionOfCaret, setPositionOfCaret] = useState({ x: 0, y: 0 });

    const timerIntervalRef = useRef(null);
    const userInputRef = useRef(null);

    return (
        <GlobalContext.Provider
            value={{
                text,
                setText,
                userInput,
                setUserInput,
                userInputCheck,
                setUserInputCheck,
                isInputBlur,
                setIsInputBlur,
                hasStarted,
                setHasStarted,
                hasFinished,
                setHasFinished,
                startingTime,
                timer,
                setTimer,
                wpm,
                setWpm,
                accuracy,
                setAccuracy,
                positionOfCaret,
                setPositionOfCaret,
                timerIntervalRef,
                userInputRef,
            }}
        >
            {children}
        </GlobalContext.Provider>
    );
};

export default GlobalContextProvider;
