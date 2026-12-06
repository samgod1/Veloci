import { useEffect, useContext } from "react";

import { TypingAreaContext } from "../TypingArea";
import { GlobalContext } from "../../../Home";

const UserInput = () => {
    const { userInputRef, userInput, setUserInput } = useContext(GlobalContext);
    const { setIsInputBlur } = useContext(TypingAreaContext);

    useEffect(() => {
        userInputRef.current.focus();
    }, []);

    return (
        <textarea
            value={userInput}
            onChange={(e) => {
                setUserInput(e.target.value);
            }}
            onBlur={() => setIsInputBlur(true)}
            ref={userInputRef}
        />
    );
};

export default UserInput;
