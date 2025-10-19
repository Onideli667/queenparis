import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Services = () => {
  const serviceCategories = [
    {
      id: "beaute",
      name: "Beauté des Mains & Pieds",
      image: "/Image/Queen_paris_Assets/Services/Service-1.jpg",
      services: [
        { name: "Pose Vernis Semi-permanent", duration: "30min", price: "25€" },
        { name: "Beauté des Mains Sans Vernis", duration: "30min", price: "16€" },
        { name: "Beauté Des Mains + Vernis Classique", duration: "30min", price: "24€" },
        { name: "Beauté des Mains & Semi-permanent", duration: "30min", price: "38€" },
        { name: "Beauté Express Pieds + Vernis", duration: "30min", price: "23€" },
      ],
    },
    {
      id: "messieurs",
      name: "Services pour Messieurs",
      image: "/Image/Queen_paris_Assets/Services/Service-2.jpg",
      services: [
        { name: "Beauté des Mains", duration: "30min", price: "16€" },
        { name: "Beauté des Pieds", duration: "1h", price: "29€" },
      ],
    },
    {
      id: "extensions",
      name: "Extensions d'Ongles",
      image: "/Image/Queen_paris_Assets/Services/Service-3.jpg",
      services: [
        { name: "Pose Complète Résine + Semi-Permanent", duration: "50min", price: "50€" },
        { name: "Pose Complète Gel Acrylique + Semi-Permanent", duration: "50min", price: "55€" },
        { name: "Pose Gel Liquide + Semi-Permanent", duration: "1h 20min", price: "70€" },
        { name: "Renfort Résine + Semi-Permanent", duration: "40min", price: "50€" },
        { name: "Pose Gainage Résine + Semi-Permanent", duration: "40min", price: "50€" },
      ],
    },
    {
      id: "chablons",
      name: "Extensions Chablons",
      image: "/Image/Queen_paris_Assets/Services/Service-4.jpg",
      services: [
        { name: "Pose Chablons Résine + Semi-Permanent", duration: "55min", price: "65€" },
        { name: "Pose Chablons Gel Acrylique + Baby Boomer", duration: "1h", price: "80€" },
        { name: "Pose Chablons Gel Liquide + Baby Boomer", duration: "1h 20min", price: "105€" },
        { name: "Pose Chablons Gel Acrylique + French", duration: "1h", price: "80€" },
        { name: "Pose Chablons Gel Liquide + French", duration: "1h 20min", price: "105€" },
      ],
    },
    {
      id: "dip",
      name: "Dip Powder",
      image: "/Image/Queen_paris_Assets/Presentation/Presentation-6.png",
      services: [
        { name: "Pose Dip Powder sur Ongles Naturels", duration: "45min", price: "50€" },
        { name: "Pose Dip Powder sur Extensions", duration: "45min", price: "59€" },
      ],
    },
    {
      id: "gelx",
      name: "Gel-X",
      image: "/Image/Queen_paris_Assets/Presentation/Presentation-7.png",
      services: [
        { name: "Pose Gel-X + Vernis Semi-Permanent", duration: "50min", price: "50€" },
        { name: "Pose Gel-X + French Semi-Permanent", duration: "55min", price: "55€" },
        { name: "Pose Gel-X + Baby Boomer", duration: "55min", price: "55€" },
      ],
    },
    {
      id: "remplissage",
      name: "Remplissage",
      image: "/Image/Queen_paris_Assets/Presentation/Presentation-8.png",
      services: [
        { name: "Remplissage Résine + Semi-Permanent", duration: "40min", price: "45€" },
        { name: "Remplissage Gel Acrylique + Semi-Permanent", duration: "40min", price: "50€" },
        { name: "Remplissage Gel Liquide + Semi-Permanent", duration: "1h 10min", price: "65€" },
        { name: "Remplissage Résine + French", duration: "50min", price: "50€" },
        { name: "Remplissage Gel Acrylique + French", duration: "55min", price: "55€" },
      ],
    },
    {
      id: "addons",
      name: "Add-ons & Divers",
      image: "/Image/Queen_paris_Assets/Presentation/Presentation-9.png",
      services: [
        { name: "Longueur Supplémentaire", duration: "10min", price: "5€" },
        { name: "Pose de Strass (3 strass)", duration: "2min", price: "1€" },
        { name: "Nail Art Personnalisé (par ongle)", duration: "5min", price: "5€" },
        { name: "Dépose Faux Ongles", duration: "15min", price: "20€" },
        { name: "Dépose Semi-permanent", duration: "10min", price: "15€" },
      ],
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/40" />
        <img
          src="/Image/Queen_paris_Assets/Presentation/Presentation-3.jpg"
          alt="Nos Services"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">Nos Services</h1>
          <p className="text-xl text-foreground/90">Plus de 35 prestations pour sublimer vos ongles</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Découvrez Notre Carte Complète</h2>
            <p className="text-muted-foreground text-lg">
              Des soins basiques aux extensions les plus élaborées
            </p>
          </div>

          <Tabs defaultValue="beaute" className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 w-full mb-8 h-auto gap-2">
              {serviceCategories.map((category) => (
                <TabsTrigger 
                  key={category.id} 
                  value={category.id}
                  className="text-xs md:text-sm py-2"
                >
                  {category.name.split(' ')[0]}
                </TabsTrigger>
              ))}
            </TabsList>

            {serviceCategories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                  {/* Image */}
                  <div className="rounded-lg overflow-hidden shadow-lg">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-[400px] object-cover"
                    />
                  </div>

                  {/* Services List */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-2xl">{category.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-4">
                        {category.services.map((service, idx) => (
                          <li key={idx} className="border-b border-border pb-4 last:border-0">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-medium text-lg flex-1">{service.name}</h4>
                              <span className="text-primary font-bold text-lg ml-4">{service.price}</span>
                            </div>
                            <p className="text-sm text-muted-foreground">Durée: {service.duration}</p>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            ))}
          </Tabs>

          {/* CTA */}
          <div className="text-center mt-16">
            <Card className="p-8 bg-muted/50">
              <h3 className="text-2xl font-bold mb-4">Prête à Réserver ?</h3>
              <p className="text-muted-foreground mb-6">
                Réservation gratuite 24/7 • Confirmation instantanée • Paiement sur place
              </p>
              <Button asChild size="lg">
                <Link to="/booking">Réserver en Ligne</Link>
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Video Gallery Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Réalisations en Vidéo</h2>
            <p className="text-muted-foreground">Découvrez nos techniques en action</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[5, 6, 7, 8, 9, 10].map((num) => (
              <div key={num} className="rounded-lg overflow-hidden shadow-lg bg-card">
                <video
                  controls
                  className="w-full aspect-[9/16] object-cover"
                  poster="/Image/Queen_paris_Assets/Services/Service-1.jpg"
                >
                  <source src={`/Image/Queen_paris_Assets/Services/Service-${num}.mp4`} type="video/mp4" />
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
