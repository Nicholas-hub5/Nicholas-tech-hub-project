'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const skills = [
  { name: 'AWS', level: 90 },
  { name: 'Docker', level: 85 },
  { name: 'Kubernetes', level: 80 },
  { name: 'Jenkins', level: 85 },
  { name: 'Terraform', level: 75 },
  { name: 'Git', level: 90 },
  { name: 'Linux', level: 85 },
  { name: 'Python', level: 80 },
];

export default function About() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              About Me
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              I'm a passionate DevOps Engineer with a focus on building and maintaining scalable, reliable, and secure infrastructure.
              My expertise lies in automating deployment processes, implementing CI/CD pipelines, and optimizing cloud resources.
            </p>

            <div className="mt-10">
              <h3 className="text-xl font-semibold text-gray-900">Skills</h3>
              <dl className="mt-4 space-y-6">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <dt className="text-sm font-medium text-gray-600">
                      {skill.name}
                    </dt>
                    <dd className="mt-2">
                      <div className="bg-gray-200 rounded-full h-2.5">
                        <motion.div
                          className="bg-indigo-600 h-2.5 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                        />
                      </div>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-10">
              <h3 className="text-xl font-semibold text-gray-900">Experience</h3>
              <div className="mt-6 space-y-8">
                {/* Add your experience items here */}
                <div className="relative pl-9">
                  <div className="absolute left-0 top-1">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white text-sm">
                      1
                    </span>
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">Senior DevOps Engineer</h4>
                  <p className="mt-2 text-gray-600">
                    Led infrastructure automation and deployment strategies for cloud-native applications.
                    Implemented GitOps workflows and reduced deployment time by 60%.
                  </p>
                </div>
                {/* Add more experience items */}
              </div>
            </div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Replace with your profile image */}
            <div className="relative h-[600px] rounded-2xl bg-gray-900 shadow-xl">
              <div className="absolute inset-0 flex items-center justify-center text-white text-lg">
                Your Profile Image Here
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
