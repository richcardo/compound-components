import List from "./List";
import Form from "./Form";
import Input from "./Input";
import Button from "./Button";
import Item from "./Item";
import Card from "./Card";

export default function Main({ children }) {
  return <main>{children}</main>;
}

Main.List = List;
Main.Form = Form;
Main.Form.Input = Input;
Main.Form.Button = Button;
Main.List.Item = Item;
Main.Card = Card;
