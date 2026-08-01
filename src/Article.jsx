function Article({ title, date, preview, content }) {
  return (
    <article className="article">
      <h3>{title}</h3>
      <p className="article-date">{date}</p>
      <p className="article-preview">{preview}</p>
      <p className="article-content">{content}</p>
    </article>
  );
}

export default Article;
