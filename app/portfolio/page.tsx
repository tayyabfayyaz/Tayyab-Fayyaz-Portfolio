'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ExternalLink, 
  Github, 
  Brain, 
  Code2, 
  Palette, 
  Sparkles,
  Filter
} from 'lucide-react';
import Image from 'next/image';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: 'AI' | 'Web' | 'Design' | 'All';
  demoLink?: string;
  githubLink?: string;
  gradient: string;
}

const projects: Project[] = [
  {
    title: 'AI Image Background Remover',
    description: 'A powerful web application using Python and OpenCV to intelligently remove backgrounds from images with precision.',
    image: '/placeholder.svg',
    tags: ['Python', 'Computer Vision', 'Next.js', 'OpenCV'],
    category: 'AI',
    demoLink: '#',
    githubLink: '#',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Agentic AI Demo',
    description: 'An autonomous AI agent that performs complex user-defined tasks in the browser with natural language processing.',
    image: '/placeholder.svg',
    tags: ['LangChain', 'Browser Automation', 'AI', 'TypeScript'],
    category: 'AI',
    demoLink: '#',
    githubLink: '#',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Modern Design System',
    description: 'A comprehensive, reusable UI kit for building scalable web applications with beautiful, accessible components.',
    image: '/placeholder.svg',
    tags: ['Tailwind CSS', 'ShadCN', 'Chakra UI', 'React'],
    category: 'Design',
    demoLink: '#',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with payment integration, inventory management, and analytics dashboard.',
    image: '/placeholder.svg',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'PostgreSQL'],
    category: 'Web',
    demoLink: '#',
    githubLink: '#',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'AI Content Generator',
    description: 'ML-powered content generation tool that creates engaging, SEO-optimized content using advanced language models.',
    image: '/placeholder.svg',
    tags: ['Python', 'GPT-4', 'FastAPI', 'React'],
    category: 'AI',
    githubLink: '#',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    title: 'Portfolio Website Builder',
    description: 'Drag-and-drop portfolio builder with customizable templates and automatic code export functionality.',
    image: '/placeholder.svg',
    tags: ['React', 'TypeScript', 'DnD Kit', 'Tailwind'],
    category: 'Web',
    demoLink: '#',
    gradient: 'from-pink-500 to-rose-500',
  },
];

const categories = [
  { name: 'All', icon: Sparkles, color: 'text-primary' },
  { name: 'AI', icon: Brain, color: 'text-purple-400' },
  { name: 'Web', icon: Code2, color: 'text-blue-400' },
  { name: 'Design', icon: Palette, color: 'text-green-400' },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<'AI' | 'Web' | 'Design' | 'All'>('All');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <main className="min-h-screen px-6 md:px-20 py-20 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Hero Section */}
      <motion.div
        className="text-center max-w-4xl mx-auto mb-16"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="inline-block mb-6"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <span className="text-6xl">💼</span>
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
          Project Portfolio
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          A curated collection of projects blending <span className="text-primary font-semibold">code</span>, 
          <span className="text-accent font-semibold"> design</span>, and 
          <span className="text-primary font-semibold"> AI</span> to create powerful digital experiences.
        </p>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        className="flex flex-wrap justify-center gap-4 mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.name;
          
          return (
            <motion.button
              key={category.name}
              onClick={() => setActiveCategory(category.name as 'AI' | 'Web' | 'Design' | 'All')}
              className={`
                group relative px-6 py-3 rounded-xl font-medium transition-all duration-300
                ${isActive 
                  ? 'bg-primary text-primary-foreground shadow-lg card-glow' 
                  : 'bg-card border border-border hover:border-primary/50'
                }
              `}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex items-center gap-2">
                <Icon className={`h-5 w-5 ${isActive ? 'text-primary-foreground' : category.color}`} />
                <span>{category.name}</span>
              </div>
              
              {isActive && (
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent rounded-full"
                  layoutId="activeCategory"
                />
              )}
            </motion.button>
          );
        })}
      </motion.div>

      {/* Projects Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <Card className="group relative overflow-hidden h-full bg-card border-border hover:border-primary/50 transition-all duration-500 card-glow">
                {/* Gradient Background Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Floating Orb Animation */}
                <motion.div
                  className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${project.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-30`}
                  animate={hoveredIndex === index ? {
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                  } : {}}
                  transition={{ duration: 3, repeat: Infinity }}
                />

                <CardContent className="p-0 h-full flex flex-col">
                  {/* Image Section */}
                  <div className="relative h-56 overflow-hidden bg-muted">
                    <Image
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    
                    {/* Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6 gap-3">
                      {project.demoLink && (
                        <Button 
                          size="sm" 
                          className="bg-primary/90 hover:bg-primary backdrop-blur-sm"
                          asChild
                        >
                          <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Demo
                          </a>
                        </Button>
                      )}
                      {project.githubLink && (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="bg-background/90 backdrop-blur-sm"
                          asChild
                        >
                          <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            Code
                          </a>
                        </Button>
                      )}
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-4 right-4">
                      <Badge className={`bg-gradient-to-r ${project.gradient} border-none text-white font-semibold shadow-lg`}>
                        {project.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 flex-1 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <Badge 
                          key={idx}
                          variant="secondary"
                          className="text-xs bg-secondary/50 hover:bg-secondary transition-colors"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Animated Bottom Line */}
                    <motion.div
                      className={`h-1 w-0 bg-gradient-to-r ${project.gradient} rounded-full mt-4 group-hover:w-full transition-all duration-500`}
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <motion.div
          className="text-center py-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Filter className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-2xl font-semibold mb-2">No projects found</h3>
          <p className="text-muted-foreground">Try selecting a different category</p>
        </motion.div>
      )}

      {/* Call to Action */}
      <motion.div
        className="text-center mt-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h3 className="text-3xl font-bold mb-4">Like what you see?</h3>
        <p className="text-muted-foreground mb-6">Let is collaborate and build something amazing together.</p>
        <Button size="lg" className="glow-effect">
          Get in Touch
          <Sparkles className="ml-2 h-5 w-5" />
        </Button>
      </motion.div>
    </main>
  );
}