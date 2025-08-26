import { BrowserRouter, Route, Routes } from "react-router-dom";
import Sender from "./Sender";
import Receiver from "./Receiver";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route Component={Sender} path="/sender" />
        <Route Component={Receiver} path="/receiver" />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
