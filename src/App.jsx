
import Home from "./pages/home/home"
import About from "./pages/about/About"
import Shoppage from "./pages/shopPage/ShopPage"
import Shop from "./pages/shop/shop";
import { Route , Routes } from "react-router-dom";
import ShopPages from "./pages/shopPages/shopPages"
import CreateArticles from "./pages/createArticle/CreateArticles"


function App() {
  return (
    <div>

      <Routes>

        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/Shop" element={<Shop/>} />
        <Route path="/ShopPage/:id" element={<Shoppage/>} />
        <Route path="/ShopPages/:id" element={<ShopPages/>} />
        <Route path="/Create-Articels" element={<CreateArticles/>}/>
        

      </Routes>
    </div>
  );
}

export default App;
