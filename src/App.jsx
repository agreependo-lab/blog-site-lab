import Header from "./Header";
import About from "./About";
import ArticleList from "./ArticleList";
import blogData from "./blog";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header
        title={blogData.header.title}
        subtitle={blogData.header.subtitle}
      />
      <About
        name={blogData.about.name}
        bio={blogData.about.bio}
        profilePic={blogData.about.profilePic}
      />
      <ArticleList articles={blogData.articles} />
    </div>
  );
}

export default App;
