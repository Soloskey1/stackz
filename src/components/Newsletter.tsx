import { useState } from "react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const Newsletter = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      toast({
        title: "Please accept the terms",
        description: "You need to agree to the terms and conditions.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Successfully subscribed!",
      description: "Thank you for subscribing to our newsletter.",
    });
    setName("");
    setEmail("");
    setAgreed(false);
  };

  return (
    <section className="bg-card py-16 text-center relative overflow-hidden">
      {/* Wavy top border */}
      <div className="absolute top-0 left-0 w-full overflow-hidden">
        <svg
          className="relative block w-full h-12"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            className="fill-secondary"
          />
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto px-6 lg:px-8 pt-8"
      >
        <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-2">
          Subscribe To Our Newsletter
        </h2>
        <p className="mb-8 text-base text-muted-foreground font-serif">
          Get the latest articles and insights straight to your inbox.
        </p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row justify-center items-center gap-4"
        >
          <input
            type="text"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-label="Your name"
            className="w-full md:w-1/3 px-4 py-3 border border-border bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
            required
          />

          <input
            type="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            aria-label="Your email"
            className="w-full md:w-1/3 px-4 py-3 border border-border bg-background rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition"
            required
          />

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="px-8 py-3 gradient-brand text-primary-foreground font-semibold rounded-lg shadow-brand hover:shadow-brand-medium transition-all"
          >
            Subscribe
          </motion.button>
        </form>

        <div className="mt-6 flex justify-center items-center space-x-2 text-sm text-muted-foreground">
          <input
            id="terms"
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="w-4 h-4 border-border rounded focus:ring-primary accent-primary"
          />
          <label htmlFor="terms" className="cursor-pointer">
            I agree to the{" "}
            <a href="#" className="text-primary hover:underline">
              Terms & Conditions
            </a>
          </label>
        </div>
      </motion.div>
    </section>
  );
};

export default Newsletter;