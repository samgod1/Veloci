import { useContext } from "react";

import "./Home.css";

const Home = () => {
    return (
        <div className="home">
            <div className="cards">
                <div className="soloMode"></div>
                <div className="againstFriendMode"></div>
                <div className="onlineMode"></div>
            </div>
        </div>
    );
};

export default Home;
