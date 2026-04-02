import { Link } from 'react-router-dom';
import { HiHeart } from 'react-icons/hi';
import { FaYoutube, FaTwitter, FaGithub, FaDiscord } from 'react-icons/fa';

export default function Footer({ onDonateClick }) {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Content',
      links: [
        { label: 'Blog', url: '/blog' },
        { label: 'Downloads', url: '/downloads' },
        { label: 'Categories', url: '/blog' },
      ]
    },
    {
      title: 'Platform',
      links: [
        { label: 'About Us', url: '/about' },
        { label: 'Contact', url: '/contact' },
        { label: 'Privacy Policy', url: '/privacy' },
      ]
    },
    {
      title: 'More',
      links: [
        { label: 'Windows', url: '/downloads?os=windows' },
        { label: 'Mac', url: '/downloads?os=mac' },
        { label: 'Linux', url: '/downloads?os=linux' },
      ]
    }
  ];

  return (
    <footer className="relative border-t border-dark-700/50 mt-16">
      {/* Gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4 group">
              <img src="/logo.png" alt="BootUP Tech" className="w-10 h-10 group-hover:scale-110 transition-transform" />
              <span className="text-xl font-bold gradient-text">BootUP Tech</span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed mb-6 max-w-sm">
              Your gateway to free tech tutorials, downloads, and resources. 
              Everything is completely FREE — powered by community support.
            </p>

            {/* Donation CTA */}
            <button
              onClick={onDonateClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold
                bg-gradient-to-r from-pink-500 to-rose-500 text-white
                hover:shadow-lg hover:shadow-pink-500/25 hover:scale-[1.02] transition-all duration-300"
            >
              <span>☕</span>
              Buy Me a Coffee
            </button>

            {/* Social links */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: FaYoutube, url: '#', color: 'hover:text-red-500' },
                { icon: FaTwitter, url: '#', color: 'hover:text-blue-400' },
                { icon: FaGithub, url: '#', color: 'hover:text-white' },
                { icon: FaDiscord, url: '#', color: 'hover:text-indigo-400' },
              ].map(({ icon: Icon, url, color }, i) => (
                <a
                  key={`${url}-${i}`}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2.5 rounded-xl bg-dark-800/50 text-dark-400 ${color} transition-all hover:scale-110`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.url}
                      className="text-sm text-dark-400 hover:text-primary-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-dark-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-dark-500">
            © {currentYear} BootUP Tech. All rights reserved.
          </p>
          <p className="text-sm text-dark-500 flex items-center gap-1">
            Made with <HiHeart className="w-4 h-4 text-rose-500" /> for the tech community
          </p>
        </div>
      </div>
    </footer>
  );
}
