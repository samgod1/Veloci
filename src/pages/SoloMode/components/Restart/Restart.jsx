import { useRef, useContext } from "react";

import { typingText } from "../../../../contants.js";
import { SoloModeContext } from "../../../../context/SoloModeContext.jsx";

const Restart = () => {
    const restartImgRef = useRef(null);
    const restartBtnRef = useRef(null);

    const {
        setText,
        setHasStarted,
        setHasFinished,
        setUserInput,
        setUserInputCheck,
        setPositionOfCaret,
        selectedTimer,
        setTimer,
        timerIntervalRef,
        userInputRef,
    } = useContext(SoloModeContext);

    function changeRestartImg(color) {
        if (color == "light") {
            restartImgRef.current.src = "/images/restartLight.svg";
        } else if (color === "dark")
            restartImgRef.current.src = "/images/restartDark.svg";
    }

    function restart() {
        setHasStarted(false);
        setHasFinished(false);
        setTimer(selectedTimer);
        clearInterval(timerIntervalRef.current);
        restartBtnRef.current.blur();
        setText(
            typingText[Math.floor(Math.random() * (typingText.length - 1))],
        );
        setUserInputCheck([]);
        setPositionOfCaret({ x: 0, y: 0 });
        userInputRef.current?.focus();
        setUserInput("");
    }

    return (
        <button
            onClick={restart}
            className="restartBtn"
            onFocus={() => changeRestartImg("light")}
            onBlur={() => changeRestartImg("dark")}
            ref={restartBtnRef}
        >
            <img
                src="/images/restartDark.svg"
                alt="restart icon"
                ref={restartImgRef}
                onMouseOver={() => changeRestartImg("light")}
                onMouseOut={() => changeRestartImg("dark")}
            />
        </button>
    );
};

export default Restart;
