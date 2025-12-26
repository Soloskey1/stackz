import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Twitter,
  Linkedin,
  Facebook,
  Link2,
  Bookmark,
  Heart,
  MessageCircle,
  ArrowLeft,
  Clock,
  Calendar,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import ArticleCard from "@/components/ArticleCard";
import { articles } from "@/data/articles";
import { useToast } from "@/hooks/use-toast";

const Article = () => {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();

  const article = articles.find((a) => a.id === id);
  const relatedArticles = articles.filter((a) => a.id !== id).slice(0, 3);

  if (!article) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4">
            Article Not Found
          </h1>
          <Link to="/" className="text-primary hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  const handleShare = (platform: string) => {
    toast({
      title: `Shared on ${platform}`,
      description: "Thanks for sharing!",
    });
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({
      title: "Link copied!",
      description: "Article link copied to clipboard.",
    });
  };

  const handleBookmark = () => {
    toast({
      title: "Article saved!",
      description: "Added to your reading list.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative">
        <div className="h-[50vh] md:h-[60vh] relative overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/50 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <div className="max-w-4xl mx-auto px-4 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Link>

              <span className="inline-block px-4 py-1.5 gradient-brand text-primary-foreground rounded-full text-sm font-semibold uppercase tracking-wide mb-4">
                {article.category}
              </span>

              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground leading-tight mb-6">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-primary-foreground/80">
                <div className="flex items-center gap-3">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary-foreground/30"
                  />
                  <div>
                    <p className="font-medium text-primary-foreground">
                      {article.author.name}
                    </p>
                    <p className="text-sm text-primary-foreground/60">Author</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{article.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{article.readTime}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_80px] gap-8">
            {/* Main Content */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="article-content text-foreground"
            >
              {/* Excerpt */}
              <p className="text-xl md:text-2xl font-serif text-muted-foreground leading-relaxed mb-8 border-l-4 border-secondary pl-6">
                {article.excerpt}
              </p>

              {/* Render content as HTML-like sections */}
              {article.content.split("\n\n").map((paragraph, index) => {
                if (paragraph.startsWith("## ")) {
                  return (
                    <h2 key={index} className="text-2xl md:text-3xl font-bold mt-10 mb-4">
                      {paragraph.replace("## ", "")}
                    </h2>
                  );
                }
                if (paragraph.startsWith("### ")) {
                  return (
                    <h3 key={index} className="text-xl md:text-2xl font-semibold mt-8 mb-3">
                      {paragraph.replace("### ", "")}
                    </h3>
                  );
                }
                if (paragraph.startsWith("> ")) {
                  return (
                    <blockquote
                      key={index}
                      className="border-l-4 border-primary pl-6 py-2 my-8 italic text-muted-foreground bg-muted/50 rounded-r-lg"
                    >
                      {paragraph.replace("> ", "")}
                    </blockquote>
                  );
                }
                if (paragraph.startsWith("- ")) {
                  const items = paragraph.split("\n").filter((item) => item.startsWith("- "));
                  return (
                    <ul key={index} className="mb-6 pl-6 list-disc space-y-2">
                      {items.map((item, i) => (
                        <li key={i}>{item.replace("- ", "")}</li>
                      ))}
                    </ul>
                  );
                }
                if (paragraph.trim()) {
                  return (
                    <p key={index} className="mb-6">
                      {paragraph}
                    </p>
                  );
                }
                return null;
              })}

              {/* Tags */}
              <div className="mt-12 pt-8 border-t border-border">
                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                  Tags
                </h4>
                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag, index) => (
                    <span
                      key={tag}
                      className={`px-4 py-2 rounded-full text-sm font-medium ${
                        index % 2 === 0
                          ? "bg-secondary/10 text-secondary"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Author Bio */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-12 p-8 gradient-brand-soft rounded-2xl"
              >
                <div className="flex flex-col sm:flex-row items-start gap-6">
                  <img
                    src={article.author.avatar}
                    alt={article.author.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-card"
                  />
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-foreground mb-1">
                      Written by {article.author.name}
                    </h4>
                    <p className="text-muted-foreground mb-4">{article.author.bio}</p>
                    {article.author.social && (
                      <div className="flex gap-3">
                        {article.author.social.twitter && (
                          <a
                            href={`https://twitter.com/${article.author.social.twitter}`}
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            <Twitter className="w-5 h-5" />
                          </a>
                        )}
                        {article.author.social.linkedin && (
                          <a
                            href={`https://linkedin.com/in/${article.author.social.linkedin}`}
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            <Linkedin className="w-5 h-5" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.article>

            {/* Floating Sidebar - Share Actions */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleShare("Twitter")}
                  className="w-12 h-12 rounded-full bg-card shadow-card flex items-center justify-center text-muted-foreground hover:text-primary hover:shadow-brand transition-all"
                  title="Share on Twitter"
                >
                  <Twitter className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleShare("LinkedIn")}
                  className="w-12 h-12 rounded-full bg-card shadow-card flex items-center justify-center text-muted-foreground hover:text-primary hover:shadow-brand transition-all"
                  title="Share on LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleShare("Facebook")}
                  className="w-12 h-12 rounded-full bg-card shadow-card flex items-center justify-center text-muted-foreground hover:text-primary hover:shadow-brand transition-all"
                  title="Share on Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyLink}
                  className="w-12 h-12 rounded-full bg-card shadow-card flex items-center justify-center text-muted-foreground hover:text-primary hover:shadow-brand transition-all"
                  title="Copy link"
                >
                  <Link2 className="w-5 h-5" />
                </motion.button>
                <div className="w-12 h-px bg-border mx-auto" />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleBookmark}
                  className="w-12 h-12 rounded-full bg-card shadow-card flex items-center justify-center text-muted-foreground hover:text-secondary hover:shadow-brand transition-all"
                  title="Bookmark"
                >
                  <Bookmark className="w-5 h-5" />
                </motion.button>
              </div>
            </aside>
          </div>

          {/* Mobile Share Bar */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-40">
            <div className="flex items-center justify-around">
              <button
                onClick={() => handleShare("Twitter")}
                className="flex flex-col items-center gap-1 text-muted-foreground"
              >
                <Twitter className="w-5 h-5" />
                <span className="text-xs">Tweet</span>
              </button>
              <button
                onClick={() => handleShare("LinkedIn")}
                className="flex flex-col items-center gap-1 text-muted-foreground"
              >
                <Linkedin className="w-5 h-5" />
                <span className="text-xs">Share</span>
              </button>
              <button
                onClick={handleCopyLink}
                className="flex flex-col items-center gap-1 text-muted-foreground"
              >
                <Link2 className="w-5 h-5" />
                <span className="text-xs">Copy</span>
              </button>
              <button
                onClick={handleBookmark}
                className="flex flex-col items-center gap-1 text-muted-foreground"
              >
                <Bookmark className="w-5 h-5" />
                <span className="text-xs">Save</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Comments Section Placeholder */}
      <section className="py-12 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-8">
              <MessageCircle className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-serif font-bold text-foreground">
                Comments (12)
              </h2>
            </div>

            {/* Comment Input */}
            <div className="bg-card rounded-xl p-6 shadow-card mb-8">
              <textarea
                placeholder="Share your thoughts..."
                className="w-full p-4 bg-background border border-border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary transition"
                rows={4}
              />
              <div className="flex justify-end mt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-2 gradient-brand text-primary-foreground font-semibold rounded-lg shadow-brand"
                >
                  Post Comment
                </motion.button>
              </div>
            </div>

            {/* Sample Comments */}
            {[
              {
                name: "Alex Johnson",
                avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
                date: "2 hours ago",
                content: "This is an incredibly insightful article. The points about AI adoption really resonated with my experience in the industry.",
                likes: 24,
              },
              {
                name: "Maria Garcia",
                avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
                date: "5 hours ago",
                content: "Great read! I'd love to see a follow-up piece on implementation strategies for smaller businesses.",
                likes: 18,
              },
            ].map((comment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="bg-card rounded-xl p-6 shadow-card mb-4"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={comment.avatar}
                    alt={comment.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-semibold text-foreground">{comment.name}</span>
                      <span className="text-sm text-muted-foreground">{comment.date}</span>
                    </div>
                    <p className="text-muted-foreground mb-4">{comment.content}</p>
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors">
                        <Heart className="w-4 h-4" />
                        <span>{comment.likes}</span>
                      </button>
                      <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        Reply
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-serif font-bold text-foreground mb-4">
              Related Articles
            </h2>
            <p className="text-muted-foreground">Continue exploring similar topics</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedArticles.map((relatedArticle, index) => (
              <motion.div
                key={relatedArticle.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
              >
                <ArticleCard {...relatedArticle} author={relatedArticle.author} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />

      {/* Spacer for mobile share bar */}
      <div className="h-20 lg:hidden" />
    </div>
  );
};

export default Article;