import { useState, useRef, useEffect, createContext } from "react";

import "./Home.css";
import Timer from "./components/Timer/Timer";
import TypingArea from "./components/TypingArea/TypingArea";
import Restart from "./components/TypingArea/Restart/Restart";
import Stats from "./components/Stats/Stats";
import Keymap from "./components/Keymap/Keymap";
import { typingText } from "../../contants.js";

export const GlobalContext = createContext();

const Home = () => {
    const [text, setText] = useState(
        typingText[Math.floor(Math.random() * (typingText.length - 1))],
    );
    const [userInput, setUserInput] = useState("");
    const [userInputCheck, setUserInputCheck] = useState([]);
    const [hasStarted, setHasStarted] = useState(false);
    const [hasFinished, setHasFinished] = useState(false);
    const [startingTime, setStartingTime] = useState(30);
    const [timer, setTimer] = useState(startingTime);
    const [wpm, setWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(0);
    const [positionOfCaret, setPositionOfCaret] = useState({ x: 0, y: 0 });

    const timerIntervalRef = useRef(null);
    const isUserInputFocusedRef = useRef(false);
    const userInputRef = useRef(null);

    function calculateWpmAndAccuracy() {
        const totalUserInput = userInputCheck.length;

        if (totalUserInput === 0) return;

        const correct_letters_typed = userInputCheck.reduce(
            (acc, currentValue) => {
                return acc + currentValue;
            },
        );
        const incorrect_letters_typed = userInputCheck.reduce(
            (acc, currentValue) => {
                return currentValue == 0 ? acc + 1 : acc;
            },
            0,
        );

        setWpm(Math.floor((correct_letters_typed / 5) * (60 / startingTime)));
        setAccuracy(Math.floor((correct_letters_typed / totalUserInput) * 100));
    }

    useEffect(() => {
        if (hasFinished) {
            calculateWpmAndAccuracy();
        }
    }, [hasFinished]);

    useEffect(() => {
        userInputRef.current.focus();
    }, []);

    return (
        <GlobalContext
            value={{
                text,
                setText,
                userInput,
                setUserInput,
                userInputCheck,
                setUserInputCheck,
                isUserInputFocusedRef,
                hasStarted,
                setHasStarted,
                setHasFinished,
                startingTime,
                timer,
                setTimer,
                wpm,
                accuracy,
                positionOfCaret,
                setPositionOfCaret,
                timerIntervalRef,
                userInputRef,
            }}
        >
            <main>
                {hasFinished ? (
                    <>
                        <Stats />
                        <Restart />
                    </>
                ) : (
                    <>
                        <Timer />
                        <TypingArea />
                        <Keymap />
                        <Restart />
                    </>
                )}
            </main>
        </GlobalContext>
    );
};

export default Home;
