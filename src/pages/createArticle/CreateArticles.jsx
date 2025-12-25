import Input from "../../componnet/input/Input";
import Navbar from "../../componnet/navbar/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import styled from "./CreateArticles.module.css";
import Footer from "../../componnet/footer/Footer";
import TextArea from "../../componnet/textarea/TextArea";
import Button from "../../componnet/button/button";

function CreateArticles() {
  //Seting variable for Api
  const [articles, setArticles] = useState([]);

  //Catching Api
  useEffect(() => {
    axios
      .get("http://localhost:8000/articles")
      .then((res) => {
        setArticles(res.data);
      })
      .catch((error) => {
        console.error(error);
      });
  },[]);

  //Seting Variable For Post Data To Api
  const [change, setChange] = useState({
    title: "",
    date: "",
    author: "",
    time: "",
    text: "",
    photo: "",
  });

  //Catching Data from Input
  const handleArtcile = (e) => {
    setChange((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  //Catching Data from Textarea
  const handleTextArea = (e) => {
    setChange((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };
  
  const last = articles.length + 1

  //Sending Data To Server
const click =  () => {
  try {
    axios.post("http://localhost:8000/articles", {
      id : last.toString() ,
      title: change.title,
      time: change.time,
      imgUrl: change.photo,
      athor: change.author,
      date: change.date,
      content: change.text,
    });

  } catch (err) {
    console.error(err);
  }
};

  return (
    <>
      <Navbar />
      <Input label="عنوان" name="title" function={handleArtcile} type="text" />

      <Input
        label="تاریخ"
        name="date"
        function={handleArtcile}
        type="date"
      />

      <Input
        label="نویسنده"
        name="author"
        function={handleArtcile}
        type="text"
      />

      <Input
        label="زمان خواندن"
        name="time"
        function={handleArtcile}
        type="text"
      />

      <Input label="عکس" name="photo" function={handleArtcile} type="text" />
      <TextArea label="متن" function={handleTextArea} name="text" />
      <Button name="ساخت مقاله" function={click} />
      <Footer />
    </>
  );
}
export default CreateArticles;
