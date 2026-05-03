import { useState, useEffect } from 'react';
import { Menu, X, UserPlus, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo4.png';

interface NavbarProps {
  onNavigate: (section: string) => void;
  onApplyNow?: () => void;
}

export default function Navbar({ onNavigate, onApplyNow }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCriteriaOpen, setIsCriteriaOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/50 shadow-lg py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center">

          {/* Logo */}
          <div
            className="text-2xl font-bold cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <span className={`transition-colors ${isScrolled ? 'text-blue-600' : 'text-white'}`}>
              <img src={logo} alt="" className='w-[300px]'/>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-4">

            {/* Criteria Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsCriteriaOpen(!isCriteriaOpen)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isScrolled
                    ? 'bg-white/20 text-white hover:bg-white/30'
                    : 'bg-black/20 text-white hover:bg-black/30'
                }`}
              >
                Criteria ▼
              </button>

              {isCriteriaOpen && (
                <div className="absolute mt-2 w-48 bg-white rounded-lg shadow-lg">

                  <button
                    onClick={() => navigate('/criterion1')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Criterion 1
                  </button>

                  <button
                    onClick={() => navigate('/criterion2')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Criterion 2
                  </button>

                  <button
                    onClick={() => navigate('/criterion3')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Criterion 3
                  </button>

                  <button
                    onClick={() => navigate('/criterion4')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Criterion 4
                  </button>

                </div>
              )}
            </div>

            {/* Apply Now Button */}
            {onApplyNow && (
              <button
                onClick={onApplyNow}
                className="flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors ml-4"
              >
                <UserPlus className="mr-2" size={18} />
                Apply Now
              </button>
            )}

            {/* Admin Login */}
            <button
              onClick={() => navigate('/admin/login')}
              className="flex items-center px-4 py-2 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors ml-4"
            >
              <Shield className="mr-2" size={18} />
              Admin Login
            </button>

          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? 'text-gray-700' : 'text-white'} />
            ) : (
              <Menu className={isScrolled ? 'text-gray-700' : 'text-white'} />
            )}
          </button>

        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 bg-white rounded-lg shadow-lg p-4">

            <button
              onClick={() => {
                navigate('/criterion1');
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left py-3 text-gray-700"
            >
              Criterion 1
            </button>

            <button
              onClick={() => {
                navigate('/criterion2');
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left py-3 text-gray-700"
            >
              Criterion 2
            </button>

            <button
              onClick={() => {
                navigate('/criterion3');
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left py-3 text-gray-700"
            >
              Criterion 3
            </button>

            <button
              onClick={() => {
                navigate('/criterion4');
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left py-3 text-gray-700"
            >
              Criterion 4
            </button>

            {onApplyNow && (
              <button
                onClick={() => {
                  onApplyNow();
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center w-full py-3 text-blue-600"
              >
                <UserPlus className="mr-2" size={18} />
                Apply Now
              </button>
            )}

            <button
              onClick={() => {
                navigate('/admin/login');
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center w-full py-3 text-gray-600"
            >
              <Shield className="mr-2" size={18} />
              Admin Login
            </button>

          </div>
        )}

      </div>
    </nav>
  );
}