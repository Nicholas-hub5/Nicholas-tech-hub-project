'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const blogPosts = [
  {
    title: "Getting Started with Kubernetes: A Beginner's Guide",
    excerpt: "Learn the basics of container orchestration with Kubernetes and how to set up your first cluster.",
    date: "March 15, 2024",
    readTime: "8 min read",
    category: "Kubernetes",
    image: "/placeholder.jpg",
  },
  {
    title: "CI/CD Best Practices for Modern Development Teams",
    excerpt: "Explore the best practices for implementing continuous integration and continuous deployment pipelines.",
    date: "March 10, 2024",
    readTime: "6 min read",
    category: "DevOps",
    image: "/placeholder.jpg",
  },
  {
    title: "Infrastructure as Code: The Future of Cloud Management",
    excerpt: "Discover how Infrastructure as Code is revolutionizing cloud infrastructure management.",
    date: "March 5, 2024",
    readTime: "7 min read",
    category: "Cloud",
    image: "/placeholder.jpg",
  },
  // Add more blog posts as needed
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Blog() {
  return (
    <div className="bg-white dark:bg-gray-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            DevOps Insights & Tutorials
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Explore articles about DevOps, cloud infrastructure, and modern development practices.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3"
        >
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              variants={item}
              className="flex flex-col items-start"
            >
              <div className="relative w-full">
                <div className="aspect-[16/9] w-full rounded-2xl bg-gray-100 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white">
                    Blog Post Image
                  </div>
                </div>
                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
              </div>
              <div className="max-w-xl">
                <div className="mt-8 flex items-center gap-x-4 text-xs">
                  <time dateTime={post.date} className="text-gray-500">
                    {post.date}
                  </time>
                  <span className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100">
                    {post.category}
                  </span>
                </div>
                <div className="group relative">
                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                    <Link href="#">
                      <span className="absolute inset-0" />
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">
                    {post.excerpt}
                  </p>
                </div>
                <div className="relative mt-8 flex items-center gap-x-4">
                  <div className="text-sm leading-6">
                    <p className="font-semibold text-gray-900">
                      <span className="absolute inset-0" />
                      {post.readTime}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
