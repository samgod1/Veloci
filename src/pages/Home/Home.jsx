import { useContext } from "react";

import "./Home.css";
import Timer from "./components/Timer/Timer";
import TypingArea from "./components/TypingArea/TypingArea";
import Restart from "./components/Restart/Restart.jsx";
import Stats from "./components/Stats/Stats";
import Keymap from "./components/Keymap/Keymap";
import { GlobalContext } from "../../context/GlobalContext.jsx";
import TypingAreaContextProvider from "../../context/TypingAreaContext.jsx";

const Home = () => {
    const { hasFinished, userInputCheck, setWpm, setAccuracy } =
        useContext(GlobalContext);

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
        <main>
            {hasFinished ? (
                <>
                    <Stats />
                    <Restart />
                </>
            ) : (
                <>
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

export default Home;
