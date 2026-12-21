import { Link } from "react-router";

import "./Home.css";

const Home = () => {
    return (
        <main className="homePage">
            <div className="cards">
                <Link className="soloMode" to={"/solo"}>
                    Solo Mode
                </Link>
                <Link className="versusMode" to={"/versus"}>
                    Versus Mode
                </Link>
                <Link className="onlineMode" to={"/online"}>
                    Online Mode
                </Link>
            </div>
        </main>
    );
};

export default Home;
