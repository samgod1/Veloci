import { createBrowserRouter, RouterProvider } from "react-router";

import { Home, SoloMode } from "./pages/index.js";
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
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;
