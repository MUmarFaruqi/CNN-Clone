
import React from 'react';
import { Link } from 'react-router-dom';
import { NewsArticle } from '../types';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'hero' | 'standard' | 'mini';
}

const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'standard' }) => {
  if (variant === 'hero') {
    return (
      <Link 
        to={`/article/${article.id}?title=${encodeURIComponent(article.title)}`}
        className="group block relative overflow-hidden rounded-lg bg-black aspect-video"
      >
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        <div className="absolute bottom-0 p-6 md:p-10 w-full">
          <span className="inline-block bg-red-600 text-white text-xs font-bold uppercase px-2 py-1 mb-4">
            {article.category}
          </span>
          <h2 className="text-white text-3xl md:text-5xl font-black leading-tight mb-4 group-hover:underline">
            {article.title}
          </h2>
          <p className="text-gray-200 text-sm md:text-lg line-clamp-2 max-w-2xl">
            {article.summary}
          </p>
        </div>
      </Link>
    );
  }

  if (variant === 'mini') {
    return (
      <Link 
        to={`/article/${article.id}?title=${encodeURIComponent(article.title)}`}
        className="flex gap-4 group py-3 border-b border-gray-100 last:border-0"
      >
        <div className="w-20 h-20 flex-shrink-0">
          <img 
            src={article.imageUrl} 
            alt={article.title} 
            className="w-full h-full object-cover rounded"
          />
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold text-gray-900 leading-tight group-hover:text-red-600 group-hover:underline">
            {article.title}
          </h4>
          <span className="text-[10px] text-gray-400 uppercase mt-1 block">
            {new Date(article.publishedAt).toLocaleDateString()}
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link 
      to={`/article/${article.id}?title=${encodeURIComponent(article.title)}`}
      className="flex flex-col group bg-white border border-gray-100 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="aspect-video overflow-hidden">
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-red-600 text-[10px] font-black uppercase mb-1">
          {article.category}
        </span>
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug group-hover:underline">
          {article.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3 mb-4">
          {article.summary}
        </p>
        <div className="mt-auto flex justify-between items-center text-[10px] text-gray-400 uppercase">
          <span>By {article.author}</span>
          <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
        </div>
      </div>
    </Link>
  );
};

export default NewsCard;
