import Article from "../../componnet/article/article";
import styled from "./home.module.css";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../componnet/navbar/Navbar";
import { Link } from "react-router-dom";
import Input from "../../componnet/input/Input";
import Footer from "../../componnet/footer/Footer";

function Home() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/articles")
      .then((res) => {
        setArticles(res.data);
      })
      .catch((error) => console.error(error));
  }, []);



  return (
    <div>
      <Navbar />
      <div className={styled.articlecontainer}>
        {articles.map((article) => (
          <Link to={`/ShopPages/${article.id}`} key={article.id}>
            <Article article={article} />
          </Link>
        ))}
      </div>

     <Footer/>
    </div>
  );
}

export default Home;
