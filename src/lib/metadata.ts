import { Metadata } from 'next';

interface MetadataProps {
  title?: string;
  description?: string;
  image?: string;
  type?: string;
  url?: string;
}

export function constructMetadata({
  title = 'Nicholas Tech-Hub - DevOps Engineer Portfolio',
  description = 'Personal portfolio and tech blog of Nicholas, showcasing DevOps expertise, projects, and insights.',
  image = '/og-image.jpg', // We'll create this later
  type = 'website',
  url = 'https://nicholastechhub.com', // Replace with your actual domain
}: MetadataProps = {}): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: image,
        },
      ],
      type,
      url,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
      creator: '@yourtwitterhandle', // Replace with your Twitter handle
    },
    icons: {
      icon: '/favicon.ico',
      shortcut: '/favicon-16x16.png',
      apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
    metadataBase: new URL('https://nicholastechhub.com'), // Replace with your actual domain
  };
}
