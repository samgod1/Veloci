import { useState, useContext } from "react";

import { SoloModeContext } from "../../../../context/SoloModeContext";

const TimerOptions = () => {
    const options = [15, 30, 45];
    const [selectedTimer, setSelectedTimer] = useState(options[1]);

    const { setTimer } = useContext(SoloModeContext);

    return (
        <div className="timerOptions">
            <div
                className="highlight"
                style={{
                    transform: `translateX(${options.indexOf(selectedTimer) * 100}%)`,
                }}
            ></div>
            {options.map((option) => (
                <button
                    className="options"
                    onClick={() => {
                        setTimer(option);
                        setSelectedTimer(option);
                    }}
                >
                    {option}
                </button>
            ))}
        </div>
    );
};

export default TimerOptions;
