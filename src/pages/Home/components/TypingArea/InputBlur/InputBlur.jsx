import { useContext } from "react";
import { GlobalContext } from "../../../../../context/GlobalContext";

const InputBlur = () => {
    const { userInputRef, isInputBlur, setIsInputBlur } =
        useContext(GlobalContext);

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
