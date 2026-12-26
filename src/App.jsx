import { createBrowserRouter, RouterProvider } from "react-router";

import { Home, SoloMode, VersusMode } from "./pages/index.js";
import SoloModeContextProvider from "./context/SoloModeContext.jsx";
import "./App.css";

let router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/solo",
        element: (
            <SoloModeContextProvider>
                <SoloMode />
            </SoloModeContextProvider>
        ),
    },
    {
        path: "/versus/:id",
        element: <VersusMode />,
    },
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;
