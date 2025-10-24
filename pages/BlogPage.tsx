import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import Card from '../components/Card';
import { blogPosts } from '../data/blogPosts';
import PageHeader from '../components/PageHeader';

const BlogPage = () => {
    return (
        <div className="pt-24 text-slate-700 dark:text-slate-300">
            <PageHeader 
                title="Insights from the Studio"
                subtitle="Explore our thoughts on architecture, design, sustainability, and the future of the built environment."
            />

            <div className="py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {blogPosts.map(post => (
                            <AnimatedSection key={post.id} className="flex">
                                <Card
                                    link={`/blog/${post.slug}`}
                                    imageUrl={post.imageUrl}
                                    title={post.title}
                                    subtitle={post.date}
                                    excerpt={post.excerpt}
                                    actionText="Read More"
                                    layout="stacked"
                                    imageHeightClass="h-56"
                                />
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogPage;