import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Body from './components/Body'


function App() {
  //? I created the useState variable here bc "view" is being used in the Body and "setView" is being used in the Header. The App component has access to both of these components
    const [view, setView] = useState(false)


  return (
    <div className="container">
        <Header viewValue={view} viewFunc={setView}/>
        <Body viewValue={view} />
    </div>  
  )
}

export default App
