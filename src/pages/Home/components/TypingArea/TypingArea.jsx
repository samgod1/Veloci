import { useState, useRef, useEffect, createContext } from "react";
import { useContext } from "react";

import UserInput from "./UserInput/UserInput";
import Words from "./Words/Words";
import { GlobalContext } from "../../Home";
import InputBlur from "./InputBlur/InputBlur";

export const TypingAreaContext = createContext();

const TypingArea = ({ checkUserInput }) => {
    const {
        text,
        hasStarted,
        setHasStarted,
        userInput,
        setUserInputCheck,
        userInputRef,
    } = useContext(GlobalContext);

    const [words, setWords] = useState(text.split(/(?<= )/));
    const [letters, setLetters] = useState(text.split(""));
    const [currentLine, setCurrentLine] = useState(0);
    const [isInputBlur, setIsInputBlur] = useState(false);

    const charsRef = useRef([]);
    const prevLetterPositionRef = useRef(0);

    function checkUserInput() {
        // userInputCheck data needs to be calculated every time from scratch maybe fix it in future if it causes performance issues
        const updatedUserInputCheck = userInput.split("").map((letter, i) => {
            if (letter === letters[i]) {
                return 1;
            } else {
                return 0;
            }
        });

        setUserInputCheck(updatedUserInputCheck);
    }

    function checkCurrentLine() {
        const currentLetterPosition =
            charsRef.current[userInput.length].offsetTop;

        if (currentLetterPosition > prevLetterPositionRef.current) {
            setCurrentLine((prev) => prev + 1);
        } else if (prevLetterPositionRef.current > currentLetterPosition) {
            setCurrentLine((prev) => prev - 1);
        }

        prevLetterPositionRef.current = currentLetterPosition;
    }

    useEffect(() => {
        if (!hasStarted && userInput.length > 0) {
            setHasStarted(true);
        }
        checkUserInput();
        checkCurrentLine();
    }, [userInput]);

    useEffect(() => {
        setWords(text.split(/(?<= )/));
        setLetters(text.split(""));
    }, [text]);

    return (
        <TypingAreaContext
            value={{
                words,
                letters,
                currentLine,
                charsRef,
                isInputBlur,
                setIsInputBlur,
                prevLetterPositionRef,
            }}
        >
            <div className="wordsWrapper">
                <Words />
                <UserInput />
                <InputBlur />
            </div>
        </TypingAreaContext>
    );
};

export default TypingArea;
