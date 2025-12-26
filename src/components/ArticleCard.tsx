import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface ArticleCardProps {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author?: {
    name: string;
    avatar: string;
  };
  variant?: "featured" | "default" | "horizontal";
}

const ArticleCard = ({
  id,
  title,
  excerpt,
  category,
  date,
  readTime,
  image,
  author,
  variant = "default",
}: ArticleCardProps) => {
  if (variant === "featured") {
    return (
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
        className="relative h-[450px] rounded-xl overflow-hidden shadow-card group"
      >
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex justify-between items-center p-4">
          <span className="text-xs bg-primary text-primary-foreground px-4 py-1.5 rounded-full uppercase font-semibold tracking-wide">
            {category}
          </span>
          <div className="text-primary-foreground text-center bg-foreground/30 backdrop-blur-sm rounded-lg px-3 py-1">
            <span className="block text-lg font-bold">{date.split(" ")[0]}</span>
            <span className="text-xs">{date.split(" ")[1]}</span>
          </div>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <Link to={`/article/${id}`}>
            <h3 className="text-xl font-serif font-semibold text-primary-foreground leading-snug hover:underline underline-offset-2">
              {title}
            </h3>
          </Link>
        </div>
      </motion.article>
    );
  }

  if (variant === "horizontal") {
    return (
      <motion.article
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        className="flex gap-4 items-start bg-card p-6 rounded-xl shadow-card hover:shadow-brand transition-shadow"
      >
        <img
          src={image}
          alt={title}
          className="w-20 h-20 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1">
          <span className="text-xs text-primary font-semibold uppercase tracking-wide">
            {category}
          </span>
          <Link to={`/article/${id}`}>
            <h3 className="font-serif text-lg font-medium mb-1 hover:text-primary transition-colors">
              {title}
            </h3>
          </Link>
          <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span>{readTime}</span>
            <span>•</span>
            <span>{date}</span>
          </div>
          <Link
            to={`/article/${id}`}
            className="text-sm text-secondary hover:text-primary mt-2 inline-block font-medium"
          >
            Read more →
          </Link>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-brand transition-all"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute top-3 left-3 text-xs bg-primary text-primary-foreground px-3 py-1 rounded-full uppercase font-semibold">
          {category}
        </span>
      </div>
      <div className="p-5">
        <Link to={`/article/${id}`}>
          <h3 className="font-serif text-lg font-semibold mb-2 hover:text-primary transition-colors line-clamp-2">
            {title}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{excerpt}</p>
        {author && (
          <div className="flex items-center gap-3">
            <img
              src={author.avatar}
              alt={author.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="text-xs">
              <p className="font-medium text-foreground">{author.name}</p>
              <p className="text-muted-foreground">
                {date} · {readTime}
              </p>
            </div>
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default ArticleCard;