
import React, { useEffect, useState } from 'react';
import { getTrendingNews } from '../services/geminiService';
import { NewsArticle, GroundingSource } from '../types';
import NewsCard from '../components/NewsCard';
import { MOCK_ARTICLES } from '../constants';

const HomePage: React.FC = () => {
  const [articles, setArticles] = useState<NewsArticle[]>(MOCK_ARTICLES);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await getTrendingNews();
        if (result.articles.length > 0) {
          setArticles(result.articles);
          setSources(result.sources);
        }
      } catch (err) {
        console.error("Home loading failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-12 text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-red-600 border-t-transparent"></div>
        <p className="mt-4 text-gray-500 font-bold uppercase tracking-widest">Aggregating Global Updates...</p>
      </div>
    );
  }

  const heroArticle = articles[0];
  const sideArticles = articles.slice(1, 4);
  const moreArticles = articles.slice(4);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
      {/* Top Section: Hero + Secondary Headlines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2">
          {heroArticle && <NewsCard article={heroArticle} variant="hero" />}
        </div>
        <div className="flex flex-col gap-6">
          <h3 className="text-xs font-black uppercase text-red-600 border-b border-gray-200 pb-2">Latest News</h3>
          {sideArticles.map(article => (
            <NewsCard key={article.id} article={article} variant="mini" />
          ))}
          <div className="bg-gray-100 p-4 rounded-lg mt-4">
            <h4 className="text-xs font-bold uppercase mb-2">Editor's Picks</h4>
            <ul className="text-sm flex flex-col gap-3">
              <li className="hover:text-red-600 cursor-pointer border-b border-gray-200 pb-2">Rising Tech Startups to Watch in 2024</li>
              <li className="hover:text-red-600 cursor-pointer border-b border-gray-200 pb-2">How to Travel Safely in the New Economy</li>
              <li className="hover:text-red-600 cursor-pointer">The Future of Remote Work: New Data</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Grid Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-black uppercase mb-6 flex items-center gap-4">
          Trending
          <span className="h-[2px] bg-red-600 flex-1"></span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {moreArticles.map(article => (
            <NewsCard key={article.id} article={article} />
          ))}
          {/* Fill with some mocks if Gemini returns fewer */}
          {moreArticles.length === 0 && MOCK_ARTICLES.map(article => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </div>

      {/* Grounding Sources */}
      {sources.length > 0 && (
        <section className="bg-gray-50 p-6 rounded-xl border border-gray-200 mb-12">
          <h3 className="text-xs font-black uppercase text-gray-400 mb-4 tracking-tighter">Verified Sources & Grounding</h3>
          <div className="flex flex-wrap gap-4">
            {sources.map((s, i) => (
              <a 
                key={i} 
                href={s.uri} 
                target="_blank" 
                rel="noreferrer" 
                className="text-xs bg-white border border-gray-200 px-3 py-2 rounded shadow-sm hover:border-red-600 transition-colors inline-flex items-center gap-2"
              >
                <i className="fas fa-external-link-alt text-[10px] text-gray-400"></i>
                <span className="max-w-[150px] truncate">{s.title}</span>
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
