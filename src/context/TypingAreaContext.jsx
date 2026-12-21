import { useState, useRef, createContext, useContext } from "react";

import { SoloModeContext } from "./SoloModeContext";

export const TypingAreaContext = createContext();

const TypingAreaContextProvider = ({ children }) => {
    const { text } = useContext(SoloModeContext);

    const [words, setWords] = useState(text.split(/(?<= )/));
    const [letters, setLetters] = useState(text.split(""));
    const [currentLine, setCurrentLine] = useState(0);

    const charsRef = useRef([]);
    const prevLetterPositionRef = useRef(0);

    return (
        <TypingAreaContext
            value={{
                words,
                setWords,
                letters,
                setLetters,
                currentLine,
                setCurrentLine,
                charsRef,
                prevLetterPositionRef,
            }}
        >
            {children}
        </TypingAreaContext>
    );
};

export default TypingAreaContextProvider;
