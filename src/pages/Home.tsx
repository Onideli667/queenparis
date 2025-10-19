import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Users, Clock, Award } from "lucide-react";
import Layout from "@/components/layout/Layout";

const Home = () => {
  const services = [
    {
      title: "Extensions d'Ongles",
      description: "Pose complète, Gel-X, chablons résine ou gel acrylique pour des ongles parfaits et durables.",
      image: "/Image/Queen_paris_Assets/Services/Service-1.jpg",
      link: "/services#extensions",
    },
    {
      title: "Soins des Mains",
      description: "Beauté des mains, manucure semi-permanente et soins express pour des mains impeccables.",
      image: "/Image/Queen_paris_Assets/Services/Service-2.jpg",
      link: "/services#soins",
    },
    {
      title: "Nail Art Créatif",
      description: "Designs personnalisés, strass, baby boomer, french manucure pour exprimer votre style unique.",
      image: "/Image/Queen_paris_Assets/Services/Service-3.jpg",
      link: "/services#nailart",
    },
  ];

  const whyUs = [
    {
      icon: Sparkles,
      title: "Créativité",
      description: "Des designs uniques et personnalisés pour des ongles qui vous ressemblent",
    },
    {
      icon: Users,
      title: "Inclusivité",
      description: "Services pour femmes et hommes dans une ambiance conviviale",
    },
    {
      icon: Clock,
      title: "Ouvert Dimanche",
      description: "Disponible 7j/7 avec des horaires flexibles jusqu'à 20h",
    },
    {
      icon: Award,
      title: "Professionnalisme",
      description: "Prothésistes expertes à l'écoute de vos besoins",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/30" />
        <img
          src="/Image/Queen_paris_Assets/Presentation/Presentation-1.jpg"
          alt="Queen Paris Salon"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Des Ongles Sublimes,<br />Uniques Comme Vous
          </h1>
          <p className="text-lg md:text-xl text-foreground/90 mb-8 max-w-2xl mx-auto">
            Salon de manucure convivial dans le Marais. Créativité, écoute et professionnalisme depuis 2022.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg">
              <Link to="/booking">Réserver en Ligne</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg">
              <Link to="/services">Découvrir nos Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Services Phares</h2>
            <p className="text-muted-foreground text-lg">
              Plus de 35 prestations pour sublimer vos mains
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Button asChild variant="link" className="p-0">
                    <Link to={service.link}>En savoir plus →</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Queen Paris Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pourquoi Queen Paris ?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-secondary text-secondary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Prête à Sublimer Vos Ongles ?</h2>
          <p className="text-lg mb-8 opacity-90">
            Réservation en ligne 24/7, gratuite et instantanée. Paiement sur place.
          </p>
          <Button asChild size="lg" variant="outline" className="bg-background text-foreground hover:bg-background/90">
            <Link to="/booking">Prendre Rendez-vous</Link>
          </Button>
          <div className="mt-8 text-sm opacity-80">
            <p>12 Rue Brantôme, Passage des Ménétriers, 75003 Paris</p>
            <p>Station Métro Etienne Marcel • Lun-Sam 10h-20h • Dim 12h-17h</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;
