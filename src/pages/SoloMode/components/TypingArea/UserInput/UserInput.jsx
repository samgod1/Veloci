import { useEffect, useContext } from "react";

import { SoloModeContext } from "../../../../../context/SoloModeContext";

const UserInput = () => {
    const { userInputRef, userInput, setUserInput, setIsInputBlur } =
        useContext(SoloModeContext);

    useEffect(() => {
        userInputRef.current.focus();
    }, []);

    return (
        <textarea
            value={userInput}
            onChange={(e) => {
                setUserInput(e.target.value);
            }}
            onFocus={() => setIsInputBlur(false)}
            onBlur={() => setIsInputBlur(true)}
            ref={userInputRef}
        />
    );
};

export default UserInput;
