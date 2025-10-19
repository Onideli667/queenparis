import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import pricingData from "@/Data/Pricing.json";

const Pricing = () => {
  const [selectedAddons, setSelectedAddons] = useState<{ [key: string]: number }>({});

  const calculateTotal = () => {
    return Object.values(selectedAddons).reduce((sum, price) => sum + price, 0);
  };

  const toggleAddon = (name: string, price: string) => {
    const priceNum = parseFloat(price.replace("€", ""));
    setSelectedAddons((prev) => {
      if (prev[name]) {
        const { [name]: removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [name]: priceNum };
    });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/40" />
        <img
          src="/Image/Queen_paris_Assets/Presentation/Presentation-13.png"
          alt="Tarifs Queen Paris"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">Nos Tarifs</h1>
          <p className="text-xl text-foreground/90">Transparence et prix fixes</p>
        </div>
      </section>

      {/* Pricing Info */}
      <section className="py-12 px-4 bg-primary/5">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-lg text-muted-foreground">
            <strong>Salon:</strong> {pricingData.salon} • <strong>Adresse:</strong> {pricingData.adresse}
          </p>
          <div className="mt-4 flex items-center justify-center space-x-2">
            <span className="text-2xl font-bold text-primary">Note: {pricingData.note}/5</span>
            <span className="text-muted-foreground">• Paiement sur place • Réservation gratuite</span>
          </div>
        </div>
      </section>

      {/* Pricing Tables */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <Tabs defaultValue="beaute" className="w-full">
            <TabsList className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 w-full mb-8 h-auto gap-2">
              <TabsTrigger value="beaute">Beauté</TabsTrigger>
              <TabsTrigger value="messieurs">Messieurs</TabsTrigger>
              <TabsTrigger value="extensions">Extensions</TabsTrigger>
              <TabsTrigger value="chablons">Chablons</TabsTrigger>
              <TabsTrigger value="dip">Dip Powder</TabsTrigger>
              <TabsTrigger value="gelx">Gel-X</TabsTrigger>
              <TabsTrigger value="remplissage">Remplissage</TabsTrigger>
              <TabsTrigger value="divers">Divers</TabsTrigger>
            </TabsList>

            {Object.entries(pricingData.prestations).map(([category, services]) => (
              <TabsContent
                key={category}
                value={category.toLowerCase().replace(/\s+/g, "")}
                className="space-y-6"
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-border">
                            <th className="text-left py-3 px-2 font-semibold">Service</th>
                            <th className="text-center py-3 px-2 font-semibold">Durée</th>
                            <th className="text-right py-3 px-2 font-semibold">Tarif</th>
                          </tr>
                        </thead>
                        <tbody>
                          {services.map((service: any, idx: number) => (
                            <tr key={idx} className="border-b border-border last:border-0 hover:bg-muted/50">
                              <td className="py-4 px-2">{service.nom}</td>
                              <td className="text-center py-4 px-2 text-muted-foreground">
                                {service.durée}
                              </td>
                              <td className="text-right py-4 px-2">
                                <span className="font-bold text-primary text-lg">{service.tarif}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">Calculateur de Prix</CardTitle>
              <p className="text-center text-muted-foreground">
                Sélectionnez vos add-ons pour estimer le coût total
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6">
                {pricingData.prestations.Divers.map((addon, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedAddons[addon.nom]
                        ? "border-primary bg-primary/5"
                        : "border-border hover:bg-muted/50"
                    }`}
                    onClick={() => toggleAddon(addon.nom, addon.tarif)}
                  >
                    <div>
                      <p className="font-medium">{addon.nom}</p>
                      <p className="text-sm text-muted-foreground">{addon.durée}</p>
                    </div>
                    <span className="font-bold text-primary">{addon.tarif}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-6">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total Estimé:</span>
                  <span className="text-primary">{calculateTotal()}€</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2 text-center">
                  Prix indicatif pour les add-ons sélectionnés (hors prestation principale)
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Notes Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="bg-primary/5">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4 text-center">Notes Pratiques</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Tous les tarifs sont fixes et affichés TTC</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Paiement sur place (CB et espèces acceptés)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Réservation gratuite en ligne 24/7</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Annulation gratuite jusqu'à 24h avant le rendez-vous</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Les durées sont indicatives et peuvent varier selon l'état des ongles</span>
                </li>
              </ul>
              <div className="mt-8 text-center">
                <Button asChild size="lg">
                  <Link to="/booking">Réserver Maintenant</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Pricing;
