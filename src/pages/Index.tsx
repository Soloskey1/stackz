import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BarChart3,
  Monitor,
  Zap,
  Users,
  DollarSign,
  FlaskConical,
  Globe,
  Palette,
  Twitter,
  Linkedin,
  Instagram,
  ChevronDown,
  Check,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import CategoryCard from "@/components/CategoryCard";
import Newsletter from "@/components/Newsletter";
import { articles, categories, popularTags } from "@/data/articles";

const categoryIcons = [BarChart3, Monitor, Zap, Users, DollarSign, FlaskConical, Globe, Palette];

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const categoryOptions = ["All", "AI", "Business", "Tech"];
  
  const filteredArticles = selectedCategory === "All" 
    ? articles 
    : articles.filter(a => a.category.toLowerCase() === selectedCategory.toLowerCase());

  const featuredArticles = articles.slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section - Trending Topics */}
      <section id="featured" className="bg-brand-pink-light py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <p className="text-foreground uppercase tracking-widest text-2xl md:text-3xl font-serif font-bold">
              Trending Topics
            </p>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto text-sm md:text-lg font-serif">
              Creating business decisions from great minds who've created impact.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
              >
                <ArticleCard
                  {...article}
                  variant="featured"
                  date={article.date.split(",")[0]}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Explore Categories
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Discover content across different topics that matter to you
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.05 * index }}
              >
                <CategoryCard
                  title={category.name}
                  count={category.count}
                  icon={categoryIcons[index]}
                  gradient={category.gradient}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="gradient-brand-soft py-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              About Stackz
            </h2>
            <div className="w-20 h-1 gradient-brand mx-auto rounded-full" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <p className="text-lg leading-relaxed text-foreground">
                <span className="font-semibold text-secondary">Stackz</span> is your trusted
                source for insightful articles, breaking news, and thought-provoking content
                across technology, business, politics, and beyond.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                We believe in empowering our readers with knowledge that matters. Our team of
                experienced writers and industry experts curate and create content that informs,
                inspires, and drives meaningful conversations.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                {["Expert Contributors", "Daily Updates", "Verified Facts"].map((feature) => (
                  <div key={feature} className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full gradient-brand flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-foreground font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { value: "500+", label: "Articles Published", primary: true },
                { value: "50K+", label: "Monthly Readers", primary: false },
                { value: "25+", label: "Expert Writers", primary: true },
                { value: "8", label: "Categories", primary: false },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card rounded-xl p-6 shadow-card text-center hover-lift"
                >
                  <p
                    className={`text-4xl font-bold mb-2 ${
                      stat.primary ? "text-primary" : "text-secondary"
                    }`}
                  >
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* News Feed Section */}
      <section id="newsfeed" className="py-10 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          {/* Category Filter */}
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-xl lg:text-2xl font-serif uppercase tracking-tight flex-grow text-foreground">
              News Feed
            </h2>

            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 text-foreground font-medium"
              >
                <span className="text-sm font-bold text-muted-foreground">Category:</span>
                <span className="inline-flex items-center bg-card border border-border rounded-lg py-2 px-3 min-w-[120px] hover:shadow-card transition-shadow">
                  <span className="text-sm lg:text-base font-serif">{selectedCategory}</span>
                  <ChevronDown
                    className={`h-4 w-4 ml-2 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                  />
                </span>
              </button>

              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute z-50 mt-2 w-full rounded-lg border border-border bg-card shadow-brand"
                >
                  {categoryOptions.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category);
                        setDropdownOpen(false);
                      }}
                      className="block w-full px-4 py-2 text-left text-foreground hover:bg-muted transition-colors first:rounded-t-lg last:rounded-b-lg"
                    >
                      {category}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-6">
              {filteredArticles.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                >
                  <ArticleCard {...article} variant="horizontal" />
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="space-y-8">
              {/* Popular Posts */}
              <div className="bg-card rounded-xl shadow-card p-6">
                <h3 className="text-xl font-serif font-bold text-foreground mb-6 pb-3 border-b-2 border-secondary">
                  Popular Posts
                </h3>
                <div className="space-y-4">
                  {articles.slice(0, 4).map((article) => (
                    <Link
                      key={article.id}
                      to={`/article/${article.id}`}
                      className="flex gap-3 group"
                    >
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div>
                        <h4 className="text-sm font-semibold text-foreground group-hover:text-secondary transition-colors leading-snug line-clamp-2">
                          {article.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">{article.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="gradient-brand rounded-xl shadow-card p-6 text-primary-foreground">
                <h3 className="text-xl font-serif font-bold mb-4">Follow Us</h3>
                <p className="text-sm mb-6 text-primary-foreground/80">
                  Stay connected and never miss an update!
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    { icon: Twitter, name: "Twitter" },
                    { icon: Linkedin, name: "LinkedIn" },
                    { icon: Instagram, name: "Instagram" },
                  ].map(({ icon: Icon, name }) => (
                    <a
                      key={name}
                      href="#"
                      className="flex items-center gap-3 bg-primary-foreground/20 hover:bg-primary-foreground/30 rounded-lg p-3 transition-colors"
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{name}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Tags Cloud */}
              <div className="bg-card rounded-xl shadow-card p-6">
                <h3 className="text-xl font-serif font-bold text-foreground mb-4">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag, index) => (
                    <Link
                      key={tag}
                      to="#"
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                        index % 2 === 0
                          ? "bg-secondary/10 text-secondary hover:bg-secondary/20"
                          : "bg-primary/10 text-primary hover:bg-primary/20"
                      }`}
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;