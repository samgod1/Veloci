import { Link, useNavigate } from "react-router";

import "./Home.css";

const Home = () => {
    const navigate = useNavigate();

    function generateRandomPath() {
        const characters = "abcdefghijklmnopqrstuvwxyz";
        const length = 8;
        let randomPath = "";

        for (let i = 1; i <= length; i++) {
            let randomNumber = Math.floor(Math.random() * characters.length);
            let isCapital = Math.floor(Math.random() * 2);
            let randomCharacter = characters[randomNumber];
            randomPath += isCapital
                ? randomCharacter.toUpperCase()
                : randomCharacter;
        }

        return randomPath;
    }

    return (
        <main className="homePage">
            <div className="cards">
                <Link className="soloMode card" to={"/solo"}>
                    Solo Mode
                </Link>
                <div
                    className="versusMode card"
                    onClick={() => {
                        navigate("/versus/" + generateRandomPath());
                    }}
                >
                    Versus Mode
                </div>
                <Link className="onlineMode card" to={"/online"}>
                    Online Mode
                </Link>
            </div>
        </main>
    );
};

export default Home;
