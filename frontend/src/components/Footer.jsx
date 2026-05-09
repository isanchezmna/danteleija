import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      data-testid="footer"
      className="bg-deep text-cream relative grain overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-3 gap-10">
        <div>
          <h3 className="font-display text-2xl">Dante Leija</h3>
          <p className="text-cream/70 mt-3 text-sm leading-relaxed max-w-xs">
            Psicólogo clínico. Acompañamiento serio para personas y para
            organizaciones donde la tensión humana ya pesa.
          </p>
        </div>

        <div>
          <p className="text-xs tracking-[0.25em] uppercase text-rose mb-4">
            Navegación
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-rose transition-colors">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/persona" className="hover:text-rose transition-colors">
                Para personas
              </Link>
            </li>
            <li>
              <Link to="/empresa" className="hover:text-rose transition-colors">
                Para empresas — CEO Learning
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs tracking-[0.25em] uppercase text-rose mb-4">
            Contacto
          </p>
          <a
            href="mailto:contacto@ceolearning.mx"
            data-testid="footer-email"
            className="flex items-center gap-3 text-sm hover:text-rose transition-colors"
          >
            <Mail size={16} /> contacto@ceolearning.mx
          </a>
          <p className="flex items-center gap-3 text-sm mt-3 text-cream/80">
            <MapPin size={16} /> Consultorio en Monterrey, N.L.
          </p>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} Dante Leija. Todos los derechos reservados.</p>
          <p>Diseñado con cuidado en Monterrey, México.</p>
        </div>
      </div>
    </footer>
  );
}
