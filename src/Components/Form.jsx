export default function Form({children,onsubmit}) {
  return (
    <form onSubmit={onsubmit}>
      {children}
    </form>
  )
}