import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, User, Menu, X, Shield } from "lucide-react";
import { MariscaLogo } from "@/components/MariscaLogo";
import { useAuth } from "@/hooks/use-auth";
import { useAdmin } from "@/hooks/use-admin";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

interface HeaderProps {
  showSearch?: boolean;
  searchTerm?: string;
  onSearchChange?: (value: string) => void;
  variant?: "default" | "minimal";
}

export const Header = ({ 
  showSearch = false, 
  searchTerm = "", 
  onSearchChange,
  variant: _variant = "default"
}: HeaderProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isAdmin, loading: adminLoading } = useAdmin();
  const showAdminAccess = Boolean(user && isAdmin && !adminLoading);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigationLinks = [
    { label: "Início", path: "/" },
    { label: "Produtos", path: "/produtos" },
    { label: "Como Funciona", path: "/como-funciona" },
    { label: "Sobre", path: "/sobre" },
    { label: "Contactos", path: "/contactos" },
    { label: "FAQ", path: "/faq" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-ocean text-primary-foreground shadow-elegant">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="flex items-center">
            <MariscaLogo size="sm" variant="white" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-4">
            {navigationLinks.map((link) => (
              <Button
                key={link.path}
                variant="ghost"
                size="sm"
                onClick={() => navigate(link.path)}
                className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
              >
                {link.label}
              </Button>
            ))}
            {showAdminAccess && (
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="min-h-11 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Link to="/admin">
                  <Shield className="h-4 w-4 mr-2" />
                  Administração
                </Link>
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => user ? navigate("/dashboard") : navigate("/auth")}
              aria-label={user ? "A Minha Conta" : "Iniciar sessão"}
              className="hover:bg-primary-foreground/10"
            >
              <User className="h-5 w-5" />
            </Button>
          </nav>

          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" aria-label="Abrir menu" className="hover:bg-primary-foreground/10">
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-gradient-ocean border-l-primary-foreground/20">
              <nav className="flex flex-col gap-4 mt-8">
                {navigationLinks.map((link) => (
                  <Button
                    key={link.path}
                    variant="ghost"
                    onClick={() => {
                      navigate(link.path);
                      setMobileMenuOpen(false);
                    }}
                    className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10 justify-start text-lg"
                  >
                    {link.label}
                  </Button>
                ))}
                {showAdminAccess && (
                  <Button
                    variant="ghost"
                    asChild
                    className="min-h-11 text-primary-foreground hover:bg-primary-foreground/10 justify-start text-lg"
                  >
                    <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                      <Shield className="h-5 w-5 mr-2" />
                      Administração
                    </Link>
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={() => {
                    if (user) {
                      navigate("/dashboard");
                    } else {
                      navigate("/auth");
                    }
                    setMobileMenuOpen(false);
                  }}
                  className="bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 justify-start text-lg"
                >
                  <User className="h-5 w-5 mr-2" />
                  {user ? "Minha Conta" : "Login"}
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Search Bar */}
        {showSearch && onSearchChange && (
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Procurar marisco..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
            />
          </div>
        )}
      </div>
    </header>
  );
};
