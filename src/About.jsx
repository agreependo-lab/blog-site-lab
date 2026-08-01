function About({ name, bio, profilePic }) {
  return (
    <section className="about">
      <img src={profilePic} alt={`${name}'s profile`} className="profile-pic" />
      <h2>About {name}</h2>
      <p>{bio}</p>
    </section>
  );
}

export default About;
