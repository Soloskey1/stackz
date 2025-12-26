import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  title: string;
  count: number;
  icon: LucideIcon;
  gradient: string;
  href?: string;
}

const CategoryCard = ({ title, count, icon: Icon, gradient, href = "#" }: CategoryCardProps) => {
  return (
    <Link to={href}>
      <motion.div
        whileHover={{ y: -4, scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className={`${gradient} rounded-xl p-6 text-center shadow-card hover:shadow-brand-medium transition-shadow`}
      >
        <div className="text-primary-foreground">
          <Icon className="w-12 h-12 mx-auto mb-4" strokeWidth={1.5} />
          <h3 className="text-lg font-semibold mb-1 font-serif">{title}</h3>
          <p className="text-sm text-primary-foreground/80">{count} Articles</p>
        </div>
      </motion.div>
    </Link>
  );
};

export default CategoryCard;