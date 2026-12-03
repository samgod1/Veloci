import { useState, useRef, useEffect, createContext } from "react";

import "./Home.css";
import Timer from "./components/Timer/Timer";
import TypingArea from "./components/TypingArea/TypingArea";
import Restart from "./components/TypingArea/Restart/Restart";
import Stats from "./components/Stats/Stats";
import Keymap from "./components/Keymap/Keymap";

export const GlobalContext = createContext();

const Home = () => {
    const [userInputCheck, setUserInputCheck] = useState([]);
    const isUserInputFocusedRef = useRef(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [hasFinished, setHasFinished] = useState(false);
    const [startingTime, setStartingTime] = useState(5);
    const [timer, setTimer] = useState(startingTime);
    const [wpm, setWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(0);

    const timerIntervalRef = useRef(null);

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

    return (
        <GlobalContext
            value={{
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
                timerIntervalRef,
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
