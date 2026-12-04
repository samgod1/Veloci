import { useEffect, useContext } from "react";

import { TypingAreaContext } from "../TypingArea";
import { GlobalContext } from "../../../Home";

const UserInput = () => {
    const { isUserInputFocusedRef, userInputRef, userInput, setUserInput } =
        useContext(GlobalContext);

    useEffect(() => {
        userInputRef.current.focus();

        return () => {
            isUserInputFocusedRef.current = false;
        };
    }, []);

    return (
        <textarea
            value={userInput}
            onChange={(e) => {
                setUserInput(e.target.value);
            }}
            onFocus={() => (isUserInputFocusedRef.current = true)}
            onBlur={() => (isUserInputFocusedRef.current = false)}
            ref={userInputRef}
        />
    );
};

export default UserInput;
