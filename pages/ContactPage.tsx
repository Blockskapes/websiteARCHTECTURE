import React, { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/PageHeader';

const AddressIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>;
const EmailIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>;
const PhoneIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>;

const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const LinkedInIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const BehanceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z"></path><path d="M7 10.4h1.5v7.2H7zM14.25 10.4h1.5v7.2h-1.5zM10.65 14h2.7v3.6h-2.7z"></path></svg>;

const initialFormState = {
    name: '', email: '', phone: '',
    projectType: 'Residential', message: '', contactMethod: 'Email'
};

const ContactPage = () => {
    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
    const [submitted, setSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name as keyof typeof errors]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const validate = () => {
        const newErrors: { name?: string; email?: string; message?: string } = {};
        if (!formData.name.trim()) newErrors.name = "Name is required.";
        if (!formData.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Email address is invalid.";
        }
        if (!formData.message.trim()) newErrors.message = "Message is required.";
        return newErrors;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate();
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length === 0) {
            setIsSubmitting(true);
            console.log('Form Submitted:', formData);
            setTimeout(() => {
                setSubmitted(true);
                setIsSubmitting(false);
            }, 1000);
        }
    };
    
    const resetForm = () => {
        setFormData(initialFormState);
        setErrors({});
        setSubmitted(false);
    };

    return (
        <div className="pt-24 text-slate-700 dark:text-slate-300">
            <PageHeader 
                title="Let’s Build Something Extraordinary"
                subtitle="Ready to start your next project? We’re just a message away."
            />

            <div className="py-20">
                <div className="container mx-auto px-6 grid lg:grid-cols-5 gap-12">
                    <div className="lg:col-span-3">
                        <AnimatedSection>
                            <AnimatePresence mode="wait">
                             {submitted ? (
                                <motion.div key="success" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-emerald-50 dark:bg-emerald-900/50 border-l-4 border-emerald-500 text-emerald-700 dark:text-emerald-300 p-6 rounded-lg text-center">
                                    <h3 className="font-bold text-xl">Thank you!</h3>
                                    <p className="text-base my-3">Your consultation request has been sent. We will get back to you shortly.</p>
                                    <button onClick={resetForm} className="mt-2 bg-emerald-500 text-white font-montserrat uppercase tracking-wider text-sm font-bold py-2 px-6 rounded-full hover:bg-emerald-600 transition-colors">
                                        Send Another Message
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSubmit} className="space-y-6 text-base" noValidate>
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <div>
                                            <input type="text" name="name" placeholder="Name" required value={formData.name} onChange={handleChange} className={`w-full px-4 py-3 bg-white dark:bg-slate-800 border ${errors.name ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 text-base`} />
                                            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                        </div>
                                        <div>
                                            <input type="email" name="email" placeholder="Email" required value={formData.email} onChange={handleChange} className={`w-full px-4 py-3 bg-white dark:bg-slate-800 border ${errors.email ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 text-base`} />
                                            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                                        </div>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-6">
                                        <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 text-base" />
                                        <select name="projectType" value={formData.projectType} onChange={handleChange} className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 text-base">
                                            <option>Residential</option>
                                            <option>Commercial</option>
                                            <option>Renovation</option>
                                            <option>Consultation</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <textarea name="message" placeholder="Message" rows={5} required value={formData.message} onChange={handleChange} className={`w-full px-4 py-3 bg-white dark:bg-slate-800 border ${errors.message ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'} rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 text-base`}></textarea>
                                        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                                    </div>
                                    <div>
                                        <label className="block mb-2 font-montserrat text-base font-bold">Preferred Contact</label>
                                        <div className="flex gap-6">
                                            <label className="flex items-center"><input type="radio" name="contactMethod" value="Email" checked={formData.contactMethod === 'Email'} onChange={handleChange} className="mr-2 text-emerald-500 focus:ring-emerald-500"/> Email</label>
                                            <label className="flex items-center"><input type="radio" name="contactMethod" value="Call" checked={formData.contactMethod === 'Call'} onChange={handleChange} className="mr-2 text-emerald-500 focus:ring-emerald-500"/> Call</label>
                                            <label className="flex items-center"><input type="radio" name="contactMethod" value="Video Meet" checked={formData.contactMethod === 'Video Meet'} onChange={handleChange} className="mr-2 text-emerald-500 focus:ring-emerald-500"/> Video Meet</label>
                                        </div>
                                    </div>
                                    <button type="submit" disabled={isSubmitting} className="bg-emerald-500 text-white font-montserrat uppercase tracking-wider text-sm font-bold py-3 px-8 rounded-full hover:bg-emerald-600 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                                        {isSubmitting ? 'Submitting...' : 'Book Consultation'}
                                    </button>
                                </motion.form>
                            )}
                            </AnimatePresence>
                        </AnimatedSection>
                    </div>
                    <div className="lg:col-span-2">
                        <AnimatedSection className="space-y-8">
                             <div className="font-lora">
                                <h3 className="font-montserrat text-lg font-bold text-slate-800 dark:text-white mb-4">Contact Info</h3>
                                <div className="space-y-3 text-base">
                                    <p className="flex items-center gap-3"><AddressIcon/><span>BLOCK-SKAPE STUDIO, Ashram Delhi</span></p>
                                    <p className="flex items-center gap-3"><EmailIcon/><span>blockskapestudio@gmail.com</span></p>
                                    <p className="flex items-center gap-3"><PhoneIcon/><span>+91 8851107498 (Rishabh Dev)</span></p>
                                    <p className="flex items-center gap-3"><PhoneIcon/><span>+91 8802963566 (Praveen Sharma)</span></p>
                                </div>
                            </div>
                            <div className="font-lora">
                                <h3 className="font-montserrat text-lg font-bold text-slate-800 dark:text-white mb-4">Follow Us</h3>
                                <div className="flex space-x-4">
                                    <a href="#" className="p-2 text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"><InstagramIcon /></a>
                                    <a href="#" className="p-2 text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"><LinkedInIcon /></a>
                                    <a href="#" className="p-2 text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"><BehanceIcon /></a>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </div>

            <div className="w-full h-96">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3504.142186427389!2d77.25997551508107!3d28.56549228244583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3aa335a747b%3A0x43640a4561baf230!2sAshram%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1628172464735!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    title="Google Map of Studio Location"
                ></iframe>
            </div>
        </div>
    );
};

export default ContactPage;