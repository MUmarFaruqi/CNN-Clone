
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ArticlePage from './pages/ArticlePage';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#f8f8f8]">
        <Header />
        <CategoryBar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:id" element={<CategoryPage />} />
            <Route path="/article/:id" element={<ArticlePage />} />
          </Routes>
        </main>

        <footer className="bg-black text-white py-16 px-6 md:px-12 border-t-8 border-red-600 mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-10 mb-12">
              <div className="col-span-2">
                <div className="bg-[#cc0000] inline-block px-3 py-1 text-2xl font-black tracking-tighter mb-4">
                  GNP
                </div>
                <p className="text-gray-400 text-sm max-w-xs">
                  Global News Pulse is a leader in global news and information, providing the latest updates from around the world across all digital platforms.
                </p>
              </div>
              <div>
                <h5 className="font-bold mb-4 uppercase text-xs tracking-widest">News</h5>
                <ul className="text-gray-400 text-sm flex flex-col gap-2">
                  <li className="hover:text-white cursor-pointer">World</li>
                  <li className="hover:text-white cursor-pointer">Politics</li>
                  <li className="hover:text-white cursor-pointer">Economy</li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold mb-4 uppercase text-xs tracking-widest">About</h5>
                <ul className="text-gray-400 text-sm flex flex-col gap-2">
                  <li className="hover:text-white cursor-pointer">Our Story</li>
                  <li className="hover:text-white cursor-pointer">Contact</li>
                  <li className="hover:text-white cursor-pointer">Careers</li>
                </ul>
              </div>
              <div className="col-span-2 lg:col-span-1">
                <h5 className="font-bold mb-4 uppercase text-xs tracking-widest">Follow Us</h5>
                <div className="flex gap-4 text-xl">
                  <i className="fab fa-facebook hover:text-red-500 cursor-pointer"></i>
                  <i className="fab fa-twitter hover:text-red-500 cursor-pointer"></i>
                  <i className="fab fa-instagram hover:text-red-500 cursor-pointer"></i>
                  <i className="fab fa-youtube hover:text-red-500 cursor-pointer"></i>
                </div>
              </div>
            </div>
            <div className="pt-8 border-t border-gray-800 text-[10px] text-gray-500 flex flex-col md:flex-row justify-between gap-4 uppercase font-bold tracking-widest">
              <div>© 2024 Global News Pulse. All Rights Reserved.</div>
              <div className="flex gap-6">
                <span className="hover:text-white cursor-pointer">Terms of Use</span>
                <span className="hover:text-white cursor-pointer">Privacy Policy</span>
                <span className="hover:text-white cursor-pointer">Ad Choices</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
