export interface Content {
  title: string;
  content: string;
  lastUpdated?: string;
}

export async function getContent(slug: string): Promise<Content> {
  // This is a placeholder implementation
  // In a real app, this would fetch content from a CMS or database
  return {
    title: 'Privacy Policy',
    content: 'This is a placeholder privacy policy content.',
    lastUpdated: new Date().toISOString(),
  };
} 