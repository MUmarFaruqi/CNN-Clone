
import React, { useEffect, useState } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { getArticleDetails } from '../services/geminiService';
import { NewsArticle } from '../types';

const ArticlePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialTitle = queryParams.get('title') || 'Loading News...';

  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      if (id) {
        setLoading(true);
        const data = await getArticleDetails(id, initialTitle);
        setArticle(data);
        setLoading(false);
      }
    };
    fetchDetails();
    window.scrollTo(0, 0);
  }, [id, initialTitle]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-red-600 border-t-transparent"></div>
        <p className="mt-4 text-gray-500 font-bold uppercase tracking-widest italic">Fact-checking and formatting article...</p>
      </div>
    );
  }

  if (!article) return <div className="text-center p-20">Article not found.</div>;

  return (
    <article className="max-w-4xl mx-auto px-6 py-12">
      <header className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="bg-red-600 text-white text-[10px] font-black uppercase px-2 py-0.5">
            {article.category}
          </span>
          <span className="text-[10px] text-gray-400 font-bold uppercase">
            Updated {new Date(article.publishedAt).toLocaleTimeString()} ET, {new Date(article.publishedAt).toLocaleDateString()}
          </span>
        </div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-black leading-tight text-gray-900 mb-6">
          {article.title}
        </h1>
        <div className="flex items-center gap-4 py-4 border-y border-gray-100 mb-8">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">
            {article.author.charAt(0)}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-900">By {article.author}</span>
            <span className="text-xs text-gray-500">Global News Pulse Contributor</span>
          </div>
          <div className="ml-auto flex gap-3 text-gray-400">
            <button className="hover:text-red-600"><i className="fab fa-facebook-f"></i></button>
            <button className="hover:text-red-600"><i className="fab fa-twitter"></i></button>
            <button className="hover:text-red-600"><i className="fas fa-envelope"></i></button>
          </div>
        </div>
      </header>

      <div className="mb-10 rounded-xl overflow-hidden shadow-lg border border-gray-100">
        <img src={article.imageUrl} alt={article.title} className="w-full object-cover max-h-[500px]" />
        <p className="bg-gray-100 p-3 text-[10px] text-gray-500 uppercase italic">
          Featured Image: Global News Pulse Visual Resources
        </p>
      </div>

      <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed font-light">
        <p className="text-xl md:text-2xl font-bold text-gray-900 mb-8 leading-snug">
          {article.summary}
        </p>
        
        {/* Render content as paragraphs */}
        {article.content.split('\n').map((para, i) => (
          para.trim() && <p key={i} className="mb-6">{para}</p>
        ))}
      </div>

      <footer className="mt-16 pt-8 border-t border-gray-200">
        <h4 className="text-xs font-black uppercase text-gray-400 mb-6 tracking-widest">Share this Story</h4>
        <div className="flex gap-4">
          <button className="flex-1 bg-[#1877F2] text-white py-3 rounded font-bold hover:opacity-90 transition-opacity">
            <i className="fab fa-facebook-square mr-2"></i> Facebook
          </button>
          <button className="flex-1 bg-[#1DA1F2] text-white py-3 rounded font-bold hover:opacity-90 transition-opacity">
            <i className="fab fa-twitter mr-2"></i> Twitter
          </button>
        </div>
      </footer>
    </article>
  );
};

export default ArticlePage;
