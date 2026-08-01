const blogData = {
  header: {
    title: "Code & Coffee",
    subtitle: "Musings on software, life, and everything in between",
  },
  about: {
    name: "Gloria Pendo",
    bio: "Full-stack developer in training, passionate about building clean, user-friendly web experiences. When I'm not coding, I'm exploring new tech and sharing what I learn.",
    profilePic: "https://via.placeholder.com/150",
  },
  articles: [
    {
      id: 1,
      title: "Why I Started Learning React",
      date: "July 20, 2026",
      preview:
        "A look at what pushed me to dive into component-based UI development.",
      content:
        "React changes the way you think about building interfaces. Instead of manipulating the DOM directly, you describe what the UI should look like for any given state, and React handles the rest...",
    },
    {
      id: 2,
      title: "Understanding Props vs State",
      date: "July 25, 2026",
      preview: "Breaking down two of React's most fundamental concepts.",
      content:
        "Props are read-only data passed from parent to child components, while state is data managed within a component that can change over time. Getting this distinction right is key to building predictable React apps...",
    },
    {
      id: 3,
      title: "My First Component Tree",
      date: "July 30, 2026",
      preview: "Planning out a UI before writing a single line of JSX.",
      content:
        "Before writing any code, it helps to sketch out your component hierarchy. This blog site, for example, breaks down into Header, About, ArticleList, and Article components, each with a clear responsibility...",
    },
  ],
};

export default blogData;
