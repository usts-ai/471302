import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Twitter', icon: '𝕏', url: '#' },
    { name: 'Discord', icon: '💬', url: '#' },
    { name: 'Twitch', icon: '📺', url: '#' },
    { name: 'YouTube', icon: '▶️', url: '#' },
  ];

  const footerLinks = {
    'Ligue': ['À propos', 'Règlement', 'Partenaires', 'Contact'],
    'Ressources': ['Documentation API', 'Guide', 'FAQ', 'Support'],
    'Légal': ['Mentions légales', 'CGU', 'Confidentialité', 'Cookies'],
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-slate-900/50 backdrop-blur-lg border-t border-white/10 mt-16"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3 mb-4"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">LE</span>
              </div>
              <span className="text-white text-xl font-bold">Ligue Esport</span>
            </motion.div>
            <p className="text-purple-200 text-sm mb-4">
              Plateforme de gestion complète pour votre ligue esportive. Gérez vos équipes, joueurs et matchs en toute simplicité.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-600 transition-all"
                  aria-label={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-bold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#a855f7' }}
                      className="text-purple-200 hover:text-white transition-colors text-sm block"
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-purple-200 text-sm mb-4 md:mb-0">
            © 2024 Ligue Esport. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm">
            <motion.a
              href="#"
              whileHover={{ scale: 1.1 }}
              className="text-purple-200 hover:text-white transition-colors"
            >
              Politique de confidentialité
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.1 }}
              className="text-purple-200 hover:text-white transition-colors"
            >
              Conditions d&apos;utilisation
            </motion.a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
