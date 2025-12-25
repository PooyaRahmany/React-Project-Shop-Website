import axios from "axios";
import styled from "./shopPages.module.css";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../../componnet/navbar/Navbar";
import Footer from "../../componnet/footer/Footer";

function ShopPages(props) {
  const [articels, setArticles] = useState([]);
  const params = useParams();
  useEffect(() => {
    axios
      .get(`http://localhost:8000/articles/${params.id}`)
      .then((res) => {
        setArticles(res.data);
      })
      .catch((error) => console.error(error));
  }, []);
  console.log(articels);

  return (
    <div className={styled.father}>
      <Navbar />
      <p className={styled.p1}>{articels.title}</p>
      <div className={styled.son}>
        <span className={styled.span1}>نویسنده : {articels.athor} </span>
        <span className={styled.span2}>دقیقه {articels.time}</span>
        <span className={styled.span3}>تاریخ :  {articels.date}</span>
      </div>
      <img src={articels.imgUrl} alt="" />
      <p className={styled.p2}>{articels.content}</p>
      <Footer/>
    </div>
  );
}
export default ShopPages;
