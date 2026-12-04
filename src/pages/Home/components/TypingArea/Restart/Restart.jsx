import { useRef, useContext } from "react";

import { typingText } from "../../../../../contants.js";
import { GlobalContext } from "../../../Home";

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
        startingTime,
        setTimer,
        timerIntervalRef,
        userInputRef,
    } = useContext(GlobalContext);

    function changeRestartImg(color) {
        if (color == "light") {
            restartImgRef.current.src = "/images/restartLight.svg";
        } else if (color === "dark")
            restartImgRef.current.src = "/images/restartDark.svg";
    }

    function restart() {
        setHasStarted(false);
        setHasFinished(false);
        setTimer(startingTime);
        clearInterval(timerIntervalRef.current);
        restartBtnRef.current.blur();
        setText(
            typingText[Math.floor(Math.random() * (typingText.length - 1))],
        );
        setUserInputCheck([]);
        setPositionOfCaret({ x: 0, y: 0 });
        userInputRef.current?.focus();
        setUserInput("");
        console.log("hello");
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
