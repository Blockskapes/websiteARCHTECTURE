
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import AnimatedSection from '../components/AnimatedSection';
import Card from '../components/Card';

const BlogDetailPage = () => {
    const { postSlug } = useParams<{ postSlug: string }>();
    const post = blogPosts.find(p => p.slug === postSlug);

    if (!post) {
        return (
            <div className="pt-24 min-h-screen flex flex-col items-center justify-center text-center px-6">
                <h1 className="text-4xl font-bold font-poppins text-slate-800 dark:text-white">Post Not Found</h1>
                <p className="mt-4 font-lora text-lg text-slate-600 dark:text-slate-300">Sorry, we couldn't find the article you're looking for.</p>
                <Link to="/blog" className="mt-8 bg-emerald-500 text-white font-montserrat uppercase tracking-wider text-sm font-bold py-3 px-8 rounded-full hover:bg-emerald-600 transition-colors">
                    Back to Blog
                </Link>
            </div>
        );
    }

    const otherPosts = blogPosts.filter(p => p.id !== post.id).slice(0, 3);

    return (
        <div className="pt-24 text-slate-700 dark:text-slate-300">
            <header className="relative h-[50vh] bg-slate-900 overflow-hidden">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover opacity-40 ken-burns" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="container mx-auto px-6 text-center text-white">
                        <AnimatedSection>
                            <h1 className="font-poppins text-4xl md:text-6xl font-extrabold">{post.title}</h1>
                            <p className="font-montserrat text-base uppercase tracking-wider mt-4">By {post.author} on {post.date}</p>
                        </AnimatedSection>
                    </div>
                </div>
            </header>

            <div className="py-20 bg-white dark:bg-slate-900">
                <div className="container mx-auto px-6 max-w-4xl">
                    <AnimatedSection>
                        <div className="prose prose-xl dark:prose-invert max-w-none font-lora text-slate-700 dark:text-slate-300 prose-h2:font-poppins prose-h2:font-bold prose-h2:text-slate-800 dark:prose-h2:text-white">
                            {post.content.map((block, index) => {
                                if (block.type === 'heading') {
                                    return <h2 key={index}>{block.text}</h2>;
                                }
                                return <p key={index}>{block.text}</p>;
                            })}
                        </div>
                    </AnimatedSection>
                </div>
            </div>

            {otherPosts.length > 0 && (
                 <AnimatedSection className="py-20 bg-slate-50 dark:bg-slate-950/50">
                    <div className="container mx-auto px-6">
                        <h2 className="font-poppins text-4xl font-bold text-center mb-12 text-slate-800 dark:text-white">Continue Reading</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {otherPosts.map(p => (
                                <Card
                                    key={p.id}
                                    link={`/blog/${p.slug}`}
                                    imageUrl={p.imageUrl}
                                    title={p.title}
                                    subtitle={p.date}
                                />
                            ))}
                        </div>
                    </div>
                </AnimatedSection>
            )}
        </div>
    );
};

export default BlogDetailPage;