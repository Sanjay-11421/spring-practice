import { BrowserRouter, Routes, Route } from "react-router-dom";
import AllUsers from "./pages/AllUsers";
import OneUser from "./pages/OneUser";
import NewUser from "./pages/NewUser";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AllUsers />} />
        <Route path="/user/:id" element={<OneUser />} />
        <Route path="/NewUser" element={<NewUser />} />
        <Route path="*" element={<AllUsers />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
