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
    { href: "#home", label: "Home" },
    { href: "#womens", label: "Women's" },
    { href: "#mens", label: "Men's" },
    { href: "#street", label: "On the Street" },
    { href: "#catwalk", label: "The Catwalk" },
    { href: "#adwatch", label: "On the AdWatch" },
    { href: "#about", label: "On the About" },
    { href: "#tips", label: "Tips" },

  ];

  const posts = [
    {
      id: 1,
      title: "On the Street in Brooklyn",
      imageSrc: "https://ps-react-curriculum.herokuapp.com/fashionblog/blog-image-1.jpg",
      imageAlt: "Fashionblog image",
      text:
        "Cray stunt, dolor sit amet consectetur adipiscing elit. " +
        "Fendi is on another level. " +
        "Aenean sit amet gravida nisi, et faucibus enim. " +
        "Pellentesque eget odio sed dolor dignissim semper. " +
        "Nulla vel metus scelerisque ante sollicitudin commodo.",
      continueHref: "#post-1",
    },
    {
      id: 2,
      date: "2020-11-20",
      title: "Vintage in Vogue",
      imageSrc: "https://ps-react-curriculum.herokuapp.com/fashionblog/blog-image-2.jpg",
      imageAlt: "Fashionblog image2",
      text:
        "Selfies stunt, dolor sit amet consectetur adipiscing elit. " +
        "Fendi is on another level. " +
        "Aenean sit amet gravida nisi, et faucibus enim. " +
        "Pellentesque eget odio sed dolor dignissim semper. " +
        "Nulla vel metus scelerisque ante sollicitudin commodo.",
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