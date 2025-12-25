import styled from "./article.module.css";

function Article(props) {
  return (
    <div className={styled.articleWrapper}>
      <img src={props.article.imgUrl} alt="" />
      <h3>{props.article.title}</h3>
      <p>{props.article.time}دقیقه</p>
    </div>
  );
}

export default Article;
