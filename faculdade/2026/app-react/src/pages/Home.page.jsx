const Home = ({children, title}) => {
  return (
    <div className="home-container">
      <h1>{title}</h1>
      {children}
    </div>
  )
}

export default Home