
import { getContent } from "@/lib/content";

// Use a simple markdown-to-HTML converter for demonstration purposes.
// For production, consider using a more robust library like 'marked' or 'remark'.
function Markdown({ content }: { content: string }) {
    // Very basic markdown to HTML conversion (supports only paragraphs and line breaks)
    const html = content
        .split('\n\n')
        .map(paragraph => `<p>${paragraph.replace(/\n/g, '<br />')}</p>`)
        .join('');
    return (
        <div 
            className="prose prose-lg dark:prose-invert max-w-none" 
            dangerouslySetInnerHTML={{ __html: html as string }}
        />
    )
}

export default async function PrivacyPolicyPage() {
    const content = await getContent('privacy-policy');
    const policyContent = content.content || 'Privacy policy not configured yet.';
    const lastUpdated = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <main className="flex-1 py-24 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <div className="max-w-3xl mx-auto space-y-6">
                    <h1 className="font-serif text-4xl md:text-5xl font-bold">Privacy Policy</h1>
                    
                    <p className="text-lg text-muted-foreground">
                        Last updated: {lastUpdated}
                    </p>
                    
                    <Markdown content={policyContent} />
                </div>
            </div>
        </main>
    );
}

