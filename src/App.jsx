import "./App.css";
import Navigation from "./components/Navigation/Navigation.jsx";
import ContactHeader from "./components/ContactHeading/ContactHeader.jsx";
import ContactForm from "./components/ContactForm/ContactForm.jsx";


const App = () => {
  return (
    <div>
      
      <Navigation/>
      <main className="main_container">
      <ContactHeader/>
      <ContactForm/>
      </main>

    </div>
  )
}

export default App;