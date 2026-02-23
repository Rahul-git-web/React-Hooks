import "./App.css";
import UseContext from "./hooks/UseContext/UseContext";
import UseEffect from "./hooks/UseEffect";
import ScrollToBottom from "./hooks/UseRef";
import InputFocus from "./hooks/UseRef";
import UseRef from "./hooks/UseRef";
import UseState from "./hooks/UseState";

function App() {
  return (
    <div>
      <UseState />
      <UseEffect />
      {/* <UseRef /> */}
      {/* <InputFocus /> */}
      <ScrollToBottom />
      <UseContext/>
    </div>
  );
}

export default App;
