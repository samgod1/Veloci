import { useEffect, useContext } from "react";

import {
    Keymap,
    Restart,
    Stats,
    Timer,
    TypingArea,
    TimerOptions,
} from "./components/index.js";
import { SoloModeContext } from "../../context/SoloModeContext";
import TypingAreaContextProvider from "../../context/TypingAreaContext";
import "./SoloMode.css";

const SoloMode = () => {
    const { hasFinished, userInputCheck, setWpm, setAccuracy, selectedTimer } =
        useContext(SoloModeContext);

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

        setWpm(Math.floor((correct_letters_typed / 5) * (60 / selectedTimer)));
        setAccuracy(Math.floor((correct_letters_typed / totalUserInput) * 100));
    }

    useEffect(() => {
        if (hasFinished) {
            calculateWpmAndAccuracy();
        }
    }, [hasFinished]);

    return (
        <main className="soloModePage">
            {hasFinished ? (
                <>
                    <Stats />
                    <Restart />
                </>
            ) : (
                <>
                    <TimerOptions />
                    <Timer />
                    <TypingAreaContextProvider>
                        <TypingArea />
                    </TypingAreaContextProvider>
                    <Keymap />
                    <Restart />
                </>
            )}
        </main>
    );
};

export default SoloMode;
