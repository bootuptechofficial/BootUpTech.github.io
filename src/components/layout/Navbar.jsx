import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX, HiChevronDown, HiSun, HiMoon, HiSearch, HiHeart } from 'react-icons/hi';
import { useTheme } from '../../context/ThemeContext';
import { fetchMenus, fetchSettings } from '../../utils/api';

export default function Navbar({ onDonateClick }) {
  const [menus, setMenus] = useState([]);
  const [settings, setSettings] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    fetchMenus().then(res => setMenus(res.data.menus)).catch(() => {});
    fetchSettings().then(res => setSettings(res.data.settings)).catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'glass border-b border-dark-700/50 shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/logo.png"
                alt={settings.siteName || 'BootUP Tech'}
                className="w-9 h-9 group-hover:scale-110 transition-transform duration-300"
              />
              <span className="text-lg font-bold gradient-text hidden sm:block">
                {settings.siteName || 'BootUP Tech'}
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-1" ref={dropdownRef}>
              {menus.map((menu) => (
                <div key={menu._id} className="relative">
                  {menu.children && menu.children.length > 0 ? (
                    <>
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === menu._id ? null : menu._id)}
                        className={`flex items-center gap-1 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                          ${location.pathname === menu.url
                            ? 'text-primary-400 bg-primary-500/10'
                            : 'text-dark-300 hover:text-white hover:bg-dark-800/50'
                          }`}
                      >
                        {menu.label}
                        <HiChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === menu._id ? 'rotate-180' : ''}`} />
                      </button>

                      <AnimatePresence>
                        {activeDropdown === menu._id && (
                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.96 }}
                            transition={{ duration: 0.15 }}
                            className="absolute top-full left-0 mt-2 w-48 glass rounded-xl overflow-hidden shadow-2xl border border-dark-700/50"
                          >
                            {menu.children.map((child) => (
                              <Link
                                key={child.url}
                                to={child.url}
                                className="block px-4 py-2.5 text-sm text-dark-300 hover:text-white hover:bg-primary-500/10 transition-colors"
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={menu.url}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                        ${location.pathname === menu.url
                          ? 'text-primary-400 bg-primary-500/10'
                          : 'text-dark-300 hover:text-white hover:bg-dark-800/50'
                        }`}
                    >
                      {menu.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Search toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2.5 rounded-xl text-dark-400 hover:text-white hover:bg-dark-800/50 transition-all"
                aria-label="Search"
              >
                <HiSearch className="w-5 h-5" />
              </button>

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl text-dark-400 hover:text-white hover:bg-dark-800/50 transition-all"
                aria-label="Toggle theme"
              >
                {isDark ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
              </button>

              {/* Donate button */}
              <button
                onClick={onDonateClick}
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold
                  bg-gradient-to-r from-pink-500 to-rose-500 text-white
                  hover:shadow-lg hover:shadow-pink-500/25 hover:scale-[1.02] transition-all duration-300"
              >
                <HiHeart className="w-4 h-4" />
                <span>Support</span>
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2.5 rounded-xl text-dark-400 hover:text-white hover:bg-dark-800/50 transition-all"
                aria-label="Menu"
              >
                {isOpen ? <HiX className="w-5 h-5" /> : <HiMenu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-dark-700/50 overflow-hidden"
            >
              <form onSubmit={handleSearch} className="max-w-2xl mx-auto px-4 py-3">
                <div className="relative">
                  <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search posts, tutorials, downloads..."
                    autoFocus
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-dark-800 border border-dark-600 text-white
                      placeholder-dark-400 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20
                      transition-all"
                  />
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-72 z-[60] glass shadow-2xl lg:hidden"
          >
            <div className="p-6 pt-20">
              {menus.map((menu) => (
                <div key={menu._id} className="mb-2">
                  {menu.children && menu.children.length > 0 ? (
                    <div>
                      <button
                        onClick={() => setActiveDropdown(activeDropdown === menu._id ? null : menu._id)}
                        className="flex items-center justify-between w-full px-4 py-3 rounded-xl text-dark-200 hover:bg-dark-800/50 text-left"
                      >
                        {menu.label}
                        <HiChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === menu._id ? 'rotate-180' : ''}`} />
                      </button>
                      <AnimatePresence>
                        {activeDropdown === menu._id && (
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: 'auto' }}
                            exit={{ height: 0 }}
                            className="overflow-hidden ml-4"
                          >
                            {menu.children.map((child) => (
                              <Link key={child.url} to={child.url} className="block px-4 py-2 text-sm text-dark-400 hover:text-primary-400">
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link to={menu.url} className="block px-4 py-3 rounded-xl text-dark-200 hover:bg-dark-800/50">
                      {menu.label}
                    </Link>
                  )}
                </div>
              ))}
              <button
                onClick={onDonateClick}
                className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold
                  bg-gradient-to-r from-pink-500 to-rose-500 text-white"
              >
                <HiHeart className="w-4 h-4" />
                Support Us
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
