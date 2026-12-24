import { useState, useRef, createContext } from "react";

import { typingText } from "../contants";

export const SoloModeContext = createContext();

const SoloModeContextProvider = ({ children }) => {
    const [text, setText] = useState(
        typingText[Math.floor(Math.random() * (typingText.length - 1))],
    );
    const [userInput, setUserInput] = useState("");
    const [userInputCheck, setUserInputCheck] = useState([]);
    const [isInputBlur, setIsInputBlur] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [hasFinished, setHasFinished] = useState(false);
    const [timer, setTimer] = useState(30);
    const [selectedTimer, setSelectedTimer] = useState(30);
    const [wpm, setWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(0);
    const [positionOfCaret, setPositionOfCaret] = useState({ x: 0, y: 0 });

    const timerIntervalRef = useRef(null);
    const userInputRef = useRef(null);

    return (
        <SoloModeContext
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
                selectedTimer,
                setSelectedTimer,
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
        </SoloModeContext>
    );
};

export default SoloModeContextProvider;
