import "./App.css";
import Main from "./Components/Main";
import { useState } from "react";


function App() {
  const list = ["item1", "item2", "item3"];

  const [isVisible, setIsVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const HandleSubmit = (e) => {
    e.preventDefault();
    setName(e.target[0].value);
    setEmail(e.target[1].value);
    setIsVisible(true);
  };

  return (
    <>
      <h1>Compounds components</h1>
      <Main>
        <Main.Form onsubmit={HandleSubmit}>
          <Main.Form.Input />
          <Main.Form.Input type="email" />
          <Main.Form.Button>Click me</Main.Form.Button>
        </Main.Form>
        {isVisible && (
          <Main.Card name={name} email={email} />
        )}
        <Main.List>
          {list.map((item) => {
            return <Main.List.Item key={item}>{item}</Main.List.Item>;
          })}
        </Main.List>
      </Main>
    </>
  );
}

export default App;
