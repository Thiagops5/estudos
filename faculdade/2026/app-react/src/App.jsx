import './App.css'
import Home from './pages/Home.page.jsx'

const tabs = [
 {
 title: "Tab 1",
 content: "Content for Tab 1",
 key: "tab1"
 },
 {
 title: "Tab 2",
 content: "Content for Tab 2",
 key: "tab2"
 },
 {
 title: "Tab 3",
 content: "Content for Tab 3",
 key: "tab3"
 },
 {
 title: "Tab 4",
 content: "lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
 key: "tab4"
 }

]


import Tabs from './components/Tabs.jsx'
function App() {
  return (
    <>
      <Home title="Minha pagina">
        <h1>Welcome to My App</h1>
      <Tabs tabs={tabs} />
      </Home>

    </>
  )
} 

export default App
