import { useContext } from "react";
import { SoloModeContext } from "../../../../../context/SoloModeContext";

const InputBlur = () => {
    const { userInputRef, isInputBlur, setIsInputBlur } =
        useContext(SoloModeContext);

    return (
        <div
            onClick={() => {
                userInputRef.current.focus();
                setIsInputBlur(false);
            }}
            className="inputBlur"
            style={{ display: isInputBlur ? "flex" : "none" }}
        >
            Click here or press "f" key
        </div>
    );
};

export default InputBlur;
