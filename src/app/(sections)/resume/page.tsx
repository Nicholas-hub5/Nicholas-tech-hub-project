'use client';

import { motion } from 'framer-motion';
import { FaDownload, FaBriefcase, FaGraduationCap, FaCertificate } from 'react-icons/fa';

const workExperience = [
  {
    title: 'Senior DevOps Engineer',
    company: 'Tech Corp Inc.',
    period: '2021 - Present',
    description: [
      'Led the implementation of CI/CD pipelines using Jenkins and GitHub Actions',
      'Managed and optimized AWS infrastructure using Terraform',
      'Implemented Kubernetes clusters and maintained container orchestration',
      'Reduced deployment time by 60% through automation',
    ],
  },
  {
    title: 'DevOps Engineer',
    company: 'Cloud Solutions Ltd',
    period: '2019 - 2021',
    description: [
      'Developed and maintained infrastructure as code using Terraform and CloudFormation',
      'Implemented monitoring solutions using Prometheus and Grafana',
      'Automated deployment processes using Ansible and Shell scripting',
      'Improved system reliability by implementing robust backup and disaster recovery solutions',
    ],
  },
  // Add more experience entries as needed
];

const education = [
  {
    degree: 'Master of Science in Computer Science',
    school: 'Tech University',
    period: '2017 - 2019',
    description: 'Specialized in Cloud Computing and Distributed Systems',
  },
  {
    degree: 'Bachelor of Science in Computer Engineering',
    school: 'Engineering College',
    period: '2013 - 2017',
    description: 'Focus on Software Engineering and System Architecture',
  },
];

const certifications = [
  'AWS Certified Solutions Architect - Professional',
  'Certified Kubernetes Administrator (CKA)',
  'HashiCorp Certified: Terraform Associate',
  'Red Hat Certified Engineer (RHCE)',
];

export default function Resume() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Resume</h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            A comprehensive overview of my professional experience, education, and certifications in DevOps and cloud technologies.
          </p>
          <div className="mt-10">
            <a
              href="#"
              className="inline-flex items-center rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <FaDownload className="mr-2" />
              Download Resume
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:mt-20 lg:max-w-none lg:grid-cols-12">
          <div className="lg:col-span-8 lg:w-full">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="space-y-12">
                <section>
                  <h3 className="flex items-center text-2xl font-bold text-gray-900">
                    <FaBriefcase className="mr-3" /> Work Experience
                  </h3>
                  <div className="mt-6 space-y-10">
                    {workExperience.map((job, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8 border-l-2 border-gray-200"
                      >
                        <div className="absolute w-4 h-4 bg-indigo-600 rounded-full -left-[9px] top-0" />
                        <h4 className="text-lg font-semibold text-gray-900">{job.title}</h4>
                        <p className="mt-1 text-sm text-gray-600">{job.company} | {job.period}</p>
                        <ul className="mt-4 space-y-2">
                          {job.description.map((item, i) => (
                            <li key={i} className="text-gray-600">{item}</li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="flex items-center text-2xl font-bold text-gray-900">
                    <FaGraduationCap className="mr-3" /> Education
                  </h3>
                  <div className="mt-6 space-y-10">
                    {education.map((edu, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-8 border-l-2 border-gray-200"
                      >
                        <div className="absolute w-4 h-4 bg-indigo-600 rounded-full -left-[9px] top-0" />
                        <h4 className="text-lg font-semibold text-gray-900">{edu.degree}</h4>
                        <p className="mt-1 text-sm text-gray-600">{edu.school} | {edu.period}</p>
                        <p className="mt-2 text-gray-600">{edu.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </section>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-10"
            >
              <section>
                <h3 className="flex items-center text-2xl font-bold text-gray-900">
                  <FaCertificate className="mr-3" /> Certifications
                </h3>
                <ul className="mt-6 space-y-4">
                  {certifications.map((cert, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center text-gray-600"
                    >
                      <span className="mr-2">•</span>
                      {cert}
                    </motion.li>
                  ))}
                </ul>
              </section>

              {/* Add more sections like Skills, Languages, etc. */}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
