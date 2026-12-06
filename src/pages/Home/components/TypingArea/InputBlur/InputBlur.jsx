import { useContext } from "react";
import { GlobalContext } from "../../../Home";
import { TypingAreaContext } from "../TypingArea";

const InputBlur = () => {
    const { userInputRef } = useContext(GlobalContext);
    const { isInputBlur, setIsInputBlur } = useContext(TypingAreaContext);

    return (
        <div
            onClick={() => {
                userInputRef.current.focus();
                setIsInputBlur(false);
            }}
            className="inputBlur"
            style={{ display: isInputBlur ? "flex" : "none" }}
        >
            Click here or press any key
        </div>
    );
};

export default InputBlur;
