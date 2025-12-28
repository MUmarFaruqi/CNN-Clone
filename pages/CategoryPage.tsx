
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getTrendingNews } from '../services/geminiService';
import { NewsArticle } from '../types';
import NewsCard from '../components/NewsCard';

const CategoryPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      if (id) {
        const result = await getTrendingNews(id);
        setArticles(result.articles);
      }
      setLoading(false);
    };
    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-12 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-red-600 border-t-transparent"></div>
        <p className="mt-4 text-gray-500 font-bold uppercase tracking-widest">Scanning {id} coverage...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 min-h-screen">
      <div className="mb-10">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-gray-900 mb-2">
          {id}
        </h1>
        <div className="h-2 w-24 bg-red-600"></div>
      </div>

      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="bg-white border p-12 text-center rounded-xl shadow-sm">
          <i className="fas fa-newspaper text-5xl text-gray-200 mb-4"></i>
          <h3 className="text-xl font-bold text-gray-400 uppercase">No recent stories found for this category</h3>
          <p className="text-gray-500 mt-2">Check back soon for live updates from across the globe.</p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;
