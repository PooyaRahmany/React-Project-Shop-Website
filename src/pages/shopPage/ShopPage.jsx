import { useParams } from "react-router-dom";
import Navbar from "../../componnet/navbar/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../../componnet/footer/Footer"

function ShopPage() {
  const params = useParams();

  const  [article, setArticle ] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:8000/articles/${params.id}`).then((res) => {
      setArticle(res.data);
      
    });
  },[]);
console.log(article);
  return (
    <div>
      <Navbar />
      <h2>{article.title}</h2>
      <img src={article.imgUrl} alt="" />
      <p>{article.content}</p>
      <Footer/>
    </div>
  );
}

export default ShopPage;
