import { useState, useRef, useEffect, useContext } from "react";

import UserInput from "./UserInput/UserInput";
import Words from "./Words/Words";
import { SoloModeContext } from "../../../../context/SoloModeContext";
import InputBlur from "./InputBlur/InputBlur";
import { TypingAreaContext } from "../../../../context/TypingAreaContext";

const TypingArea = ({ checkUserInput }) => {
    const {
        text,
        hasStarted,
        setHasStarted,
        userInput,
        setUserInputCheck,
        userInputRef,
    } = useContext(SoloModeContext);

    const {
        setWords,
        letters,
        setLetters,
        setCurrentLine,
        charsRef,
        prevLetterPositionRef,
    } = useContext(TypingAreaContext);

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
        <div className="typingArea">
            <div className="wordsWrapper">
                <Words />
                <UserInput />
            </div>
            <InputBlur />
        </div>
    );
};

export default TypingArea;
