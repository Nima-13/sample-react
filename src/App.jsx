import{BrowserRouter,Routes,Route} from "react-router-dom"
import Home from "./components/home";
import Login from "./components/login";
import Form from "./components/form";
function App(){
    return(
<div>
   <BrowserRouter>
   <Routes>
     <Route path ="/" element={<Home />} />
    <Route path="/log" element={<Login />} />
    <Route path="/form" element={<Form />} />

    </Routes>
    </BrowserRouter>
    
</div>
    );
}
export default App;
