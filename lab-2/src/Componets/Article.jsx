export default function Article({ post }) {
  return (
    <article id={`post-${post.id}`}>
      <h3 className="article-title">{post.title}</h3>

      <img src={post.imageSrc} alt={post.imageAlt} />

      <p>{post.text}</p>

      <a className="article-continue" href={post.continueHref}>
        continues...
      </a>
    </article>
  );
}