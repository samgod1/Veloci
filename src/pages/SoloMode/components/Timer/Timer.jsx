import { useEffect, useContext } from "react";

import { SoloModeContext } from "../../../../context/SoloModeContext";

const Timer = () => {
    const {
        timer,
        setTimer,
        hasStarted,
        setHasStarted,
        setHasFinished,
        timerIntervalRef,
    } = useContext(SoloModeContext);

    function startTimer() {
        timerIntervalRef.current = setInterval(() => {
            setTimer((prev) => prev - 1);
        }, 1000);
    }

    function stopTimer() {
        clearInterval(timerIntervalRef.current);
        setHasStarted(false);
        setHasFinished(true);
    }

    useEffect(() => {
        if (hasStarted) {
            startTimer();
        }
    }, [hasStarted]);

    useEffect(() => {
        if (timer <= 0) {
            stopTimer();
        }
    }, [timer]);

    return <div className="timer">{timer.toString().padStart(2, "0")}</div>;
};

export default Timer;
