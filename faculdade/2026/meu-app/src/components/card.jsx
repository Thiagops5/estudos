const Card = ({children, title, content }) => {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{content}</p>
      {children}

      <button type="button" onClick={() => alert('Botão do Card clicado!')}>
        Clique aqui
      </button>
    </div>
  )
}

export default Card