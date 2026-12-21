import { useContext } from "react";

import { SoloModeContext } from "../../../../context/SoloModeContext";

const Stats = () => {
    const { wpm, accuracy } = useContext(SoloModeContext);

    return (
        <div className="stats">
            Wpm: {wpm} Accuracy: {accuracy}%
        </div>
    );
};

export default Stats;
