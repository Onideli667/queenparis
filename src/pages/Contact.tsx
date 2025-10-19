import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Clock, Instagram, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message envoyé !",
      description: "Nous vous répondrons dans les plus brefs délais.",
    });
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/40" />
        <img
          src="/Image/Queen_paris_Assets/Presentation/Presentation-1.jpg"
          alt="Contact Queen Paris"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">Contactez-Nous</h1>
          <p className="text-xl text-foreground/90">Nous sommes à votre écoute</p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold mb-6">Informations</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Vous avez une question, besoin d'un conseil ou souhaitez réserver ? N'hésitez pas à nous contacter !
                </p>
              </div>

              {/* Contact Cards */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Adresse</h3>
                      <p className="text-muted-foreground">12 Rue Brantôme</p>
                      <p className="text-muted-foreground">Passage des Ménétriers</p>
                      <p className="text-muted-foreground">75003 Paris</p>
                      <p className="text-sm text-primary mt-2">Station Métro: Etienne Marcel (Ligne 4)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Horaires d'Ouverture</h3>
                      <div className="space-y-1 text-muted-foreground">
                        <p>Lundi - Samedi: 10h - 20h</p>
                        <p>Dimanche: 12h - 17h</p>
                        <p className="text-sm text-primary mt-2">Réservation en ligne 24/7</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Instagram className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Réseaux Sociaux</h3>
                      <a
                        href="https://www.instagram.com/queen_paris75003/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        @queen_paris75003
                      </a>
                      <p className="text-sm text-muted-foreground mt-2">
                        Suivez-nous pour découvrir nos dernières créations et actualités !
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card>
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold mb-6">Envoyez-nous un Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nom complet *</Label>
                      <Input id="name" placeholder="Votre nom" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" placeholder="votre@email.com" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input id="phone" type="tel" placeholder="06 12 34 56 78" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Sujet *</Label>
                      <Input id="subject" placeholder="Objet de votre message" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Décrivez votre demande, partagez vos inspirations..."
                        rows={6}
                        required
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Envoyer le Message
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                      * Champs obligatoires. Nous vous répondrons dans les 24-48h.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Comment Nous Trouver</h2>
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.5836817895856!2d2.3475!3d48.8634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1de8c3b88f%3A0x8e6a8e0dc6e4a85a!2s12%20Rue%20Brant%C3%B4me%2C%2075003%20Paris!5e0!3m2!1sfr!2sfr!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Carte Google Maps - Queen Paris"
                />
              </div>
            </CardContent>
          </Card>
          <div className="mt-8 text-center">
            <p className="text-muted-foreground">
              À 2 minutes à pied de la station Etienne Marcel • Passage des Ménétriers, cœur du Marais
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Questions Fréquentes</h2>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Quels modes de paiement acceptez-vous ?</h3>
                <p className="text-muted-foreground">
                  Nous acceptons les paiements par carte bancaire et en espèces, directement sur place après votre prestation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Puis-je annuler ou modifier mon rendez-vous ?</h3>
                <p className="text-muted-foreground">
                  Oui, les annulations et modifications sont gratuites jusqu'à 24h avant votre rendez-vous via votre espace de réservation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Faites-vous des prestations pour hommes ?</h3>
                <p className="text-muted-foreground">
                  Absolument ! Nous proposons des soins de beauté des mains et des pieds spécialement adaptés pour messieurs. En 30 minutes, vos mains seront impeccables.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Dois-je apporter des inspirations pour mon nail art ?</h3>
                <p className="text-muted-foreground">
                  C'est une excellente idée ! N'hésitez pas à nous montrer des photos ou dessins lors de votre rendez-vous. Nos prothésistes adoreront créer un design unique basé sur vos envies.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
