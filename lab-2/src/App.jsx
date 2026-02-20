import Header from "./Componets/Header.jsx";
import Article from "./Componets/Article.jsx";
import Footer from "./Componets/Footer.jsx";

export default function App() {
  const topNavLinks = [
    { href: "#womens", label: "Women's" },
    { href: "#mens", label: "Men's" },
    { href: "#street", label: "On the Street" },
    { href: "#catwalk", label: "The Catwalk" },
    { href: "#adwatch", label: "On the AdWatch" },
    { href: "#about", label: "On the About" },


  ];

  const footerNavLinks = [
    { href: "#privacy", label: "Privacy" },
    { href: "#terms", label: "Terms" },
    { href: "#support", label: "Support" },
  ];

  const posts = [
    {
      id: 1,
      title: "On the Street in Brooklyn",
      imageSrc: "/assets/blog-image-1.jpg",
      imageAlt: "A scenic placeholder image for blog post one",
      text:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officia, cupiditate. " +
        "Illum, provident. Dignissimos, esse.",
      continueHref: "#post-1",
    },
    {
      id: 2,
      title: "Blog Post Two",
      imageSrc: "https://picsum.photos/seed/post2/1200/500",
      imageAlt: "A scenic placeholder image for blog post two",
      text:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed, quaerat. " +
        "Quibusdam, beatae. Voluptatibus, optio.",
      continueHref: "#post-2",
    },
  ];

  return (
    <>
      <Header
        title="Sartire's List"
        subtitle="Better-Dressed People"
        links={topNavLinks}
      />

      <main id="blog">
        {posts.map((post) => (
          <Article key={post.id} post={post} />
        ))}
      </main>

      <Footer links={footerNavLinks} />
    </>
  );
}