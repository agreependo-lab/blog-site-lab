import Article from "./Article";

function ArticleList({ articles }) {
  return (
    <section className="article-list">
      <h2>Latest Articles</h2>
      {articles.map((article) => (
        <Article
          key={article.id}
          title={article.title}
          date={article.date}
          preview={article.preview}
          content={article.content}
        />
      ))}
    </section>
  );
}

export default ArticleList;
