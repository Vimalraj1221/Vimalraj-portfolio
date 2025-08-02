'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const projects = [
	{
		title: 'Expense Tracker',
		description: 'A modern dashboard, real-time expenses and savings, and responsive design',
		image: '/laptop.jpg',
		tags: ['HTML/CSS', 'TypeScript', 'Angular 18', 'BootStrap 5'],
		href: "https://expensetrackerinr.netlify.app/",
	},
	{
		title: 'Travela - The ease trip',
		description: 'Full-featured social platform trip booking with real-time messaging and notifications for travelers, with API payments and user authentication',
		image: '/code.jpg',
		tags: ['HTML,CSS', 'JavaScript', 'Razorpay API', 'VSCODE', 'Netlify'],
		href: "https://travel-india-gray.vercel.app/",
	},
];

export default function ProjectsSection() {
	return (
		<section className="py-20 px-4">
			<div className="max-w-6xl mx-auto">
				<motion.h2
					initial={{ opacity: 0 }}
					whileInView={{ opacity: 1 }}
					viewport={{ once: true }}
					className="text-3xl font-bold mb-12 text-center"
				>
					Featured Projects
				</motion.h2>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{projects.map((project, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.2 }}
							className="group relative bg-gray-900/50 rounded-xl overflow-hidden backdrop-blur-sm border border-gray-800"
						>
							<div className="aspect-video relative overflow-hidden">
								<Image
									src={project.image}
									alt={project.title}
									fill
									className="object-cover transition-transform duration-300 group-hover:scale-105"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent transition-transform duration-300 group-hover:scale-105" />
							</div>

							<div className="p-6">
								<h3 className="text-xl font-bold mb-2">{project.title}</h3>
								<p className="text-gray-400 mb-4">{project.description}</p>

								{/* Tags */}
								<div className="flex flex-wrap gap-2 mb-4">
									{project.tags.map((tag, i) => (
										<span key={i} className="bg-gray-800 text-white text-xs px-2 py-1 rounded">
											{tag}
										</span>
									))}
								</div>

								{/* Demo Button */}
								<a
									href={project.href}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
								>
									View Demo
								</a>
							</div>
						</motion.div>
					))}
				</div>

				<br />
				<div>
					<motion.h2
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
						className="text-2xl italic mb-8 text-center"
					>
						Want to see more?
						<a
							href="https://github.com/Vimalraj1221"
							className="text-blue-500 hover:underline ml-2"
							target="_blank"
							rel="noopener noreferrer"
						>
							Check out my GitHub
						</a>
					</motion.h2>
				</div>
			</div>
		</section>
	);
}
