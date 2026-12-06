import { useEffect, useContext } from "react";

import { TypingAreaContext } from "../TypingArea";
import { GlobalContext } from "../../../Home";

const UserInput = () => {
    const { userInputRef, userInput, setUserInput, setIsInputBlur } =
        useContext(GlobalContext);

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
