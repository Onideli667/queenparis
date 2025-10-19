import { Link } from "react-router-dom";
import { MapPin, Clock, Phone, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <img
              src="/Image/Queen_paris_Assets/logo.jpg"
              alt="Queen Paris Logo"
              className="h-16 w-auto object-contain"
            />
            <p className="text-sm opacity-90">
              Salon de manucure convivial dans le Marais. Créativité, écoute et professionnalisme pour des ongles uniques.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-primary transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-primary transition-colors">
                  À Propos
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-sm hover:text-primary transition-colors">
                  Galerie
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-sm hover:text-primary transition-colors">
                  Tarifs
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="text-sm hover:text-primary transition-colors">
                  Témoignages
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm">
                <MapPin size={18} className="mt-0.5 flex-shrink-0" />
                <span>12 Rue Brantôme<br />Passage des Ménétriers<br />75003 Paris</span>
              </li>
              <li className="flex items-center space-x-2 text-sm">
                <Clock size={18} className="flex-shrink-0" />
                <span>Lun-Sam: 10h-20h<br />Dim: 12h-17h</span>
              </li>
            </ul>
          </div>

          {/* Social & Booking */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Suivez-nous</h3>
            <div className="space-y-4">
              <a
                href="https://www.instagram.com/queen_paris75003/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm hover:text-primary transition-colors"
              >
                <Instagram size={20} />
                <span>@queen_paris75003</span>
              </a>
              <div className="pt-4">
                <Link
                  to="/booking"
                  className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:opacity-90 transition-opacity"
                >
                  Réserver en ligne
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-center text-sm opacity-80">
          <p>© {new Date().getFullYear()} Queen Paris - Tous droits réservés</p>
          <p className="mt-2">Station Métro: Etienne Marcel (Ligne 4)</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
