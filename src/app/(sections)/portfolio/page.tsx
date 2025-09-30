'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const projects = [
  {
    title: 'Cloud Infrastructure Automation',
    description: 'Automated AWS infrastructure deployment using Terraform and Ansible, reducing setup time by 70%.',
    tags: ['AWS', 'Terraform', 'Ansible', 'IaC'],
    image: '/placeholder.jpg',
  },
  {
    title: 'Kubernetes Cluster Management',
    description: 'Designed and implemented a scalable Kubernetes cluster with automated deployment pipelines.',
    tags: ['Kubernetes', 'Docker', 'GitOps', 'ArgoCD'],
    image: '/placeholder.jpg',
  },
  {
    title: 'CI/CD Pipeline Optimization',
    description: 'Developed efficient CI/CD pipelines using Jenkins and GitHub Actions, improving deployment reliability.',
    tags: ['Jenkins', 'GitHub Actions', 'CI/CD', 'DevOps'],
    image: '/placeholder.jpg',
  },
  // Add more projects as needed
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

export default function Portfolio() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Portfolio
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Explore my recent projects and contributions in DevOps and cloud infrastructure.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={item}
              className="flex flex-col bg-white rounded-2xl shadow-xl transition-transform duration-200 hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden rounded-t-2xl">
                <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white">
                  Project Preview Image
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-base text-gray-600">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-700/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6">
                  <Link
                    href="#"
                    className="text-sm font-semibold leading-6 text-indigo-600 hover:text-indigo-500"
                  >
                    Learn more <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
