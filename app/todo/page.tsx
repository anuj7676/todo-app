export default async function Page() {
  const data = await fetch('')
  const todos = await data.json()
  return (
    <ul>
      {todos.map((t) => (
        <li>{t.title}</li>
      ))}
    </ul>
  )
}
