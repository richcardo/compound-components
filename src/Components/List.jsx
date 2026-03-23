import Item from "./Item"

export default function List({children}) {
  return (
    <ul>
      {children}
    </ul>
  )
}

List.Item = Item