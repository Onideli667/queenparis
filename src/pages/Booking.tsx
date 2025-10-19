import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const Booking = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/40" />
        <img
          src="/Image/Queen_paris_Assets/Presentation/Presentation-2.jpg"
          alt="Réservation Queen Paris"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">Réservation</h1>
          <p className="text-xl text-foreground/90">Prenez rendez-vous en quelques clics</p>
        </div>
      </section>

      {/* Booking Info */}
      <section className="py-12 px-4 bg-primary/5">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <CheckCircle2 className="w-12 h-12 text-primary mb-3" />
              <h3 className="font-semibold mb-2">Disponible 24/7</h3>
              <p className="text-sm text-muted-foreground">Réservez à tout moment</p>
            </div>
            <div className="flex flex-col items-center">
              <CheckCircle2 className="w-12 h-12 text-primary mb-3" />
              <h3 className="font-semibold mb-2">Confirmation Instantanée</h3>
              <p className="text-sm text-muted-foreground">Email automatique</p>
            </div>
            <div className="flex flex-col items-center">
              <CheckCircle2 className="w-12 h-12 text-primary mb-3" />
              <h3 className="font-semibold mb-2">Paiement sur Place</h3>
              <p className="text-sm text-muted-foreground">CB et espèces acceptés</p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Embed Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <Card>
            <CardContent className="p-0">
              <div className="aspect-[16/10] w-full bg-muted/30 flex items-center justify-center">
                {/* Placeholder pour l'intégration Calendly/Planity */}
                <div className="text-center p-8">
                  <h3 className="text-2xl font-bold mb-4">Système de Réservation</h3>
                  <p className="text-muted-foreground mb-6">
                    Intégrez ici votre widget Planity ou Calendly pour permettre aux clients de réserver directement.
                  </p>
                  <div className="bg-background p-6 rounded-lg border border-border max-w-md mx-auto">
                    <p className="text-sm text-muted-foreground mb-4">
                      Pour activer la réservation en ligne, ajoutez votre code d'intégration Planity:
                    </p>
                    <code className="text-xs bg-muted p-2 rounded block">
                      {`<!-- Planity Widget Code -->`}
                    </code>
                  </div>
                  <div className="mt-8">
                    <a
                      href="https://www.planity.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:opacity-90 transition-opacity"
                    >
                      Réserver via Planity →
                    </a>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Booking FAQ */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Questions sur la Réservation</h2>
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Comment réserver un rendez-vous ?</h3>
                <p className="text-muted-foreground">
                  Utilisez le formulaire de réservation ci-dessus pour sélectionner votre service, la date et l'heure qui vous conviennent. Vous recevrez une confirmation par email immédiatement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">La réservation est-elle gratuite ?</h3>
                <p className="text-muted-foreground">
                  Oui, la réservation en ligne est 100% gratuite. Aucun acompte n'est demandé, le paiement se fait uniquement sur place après votre prestation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Puis-je annuler mon rendez-vous ?</h3>
                <p className="text-muted-foreground">
                  Oui, les annulations sont gratuites jusqu'à 24h avant votre rendez-vous. Au-delà, des frais peuvent s'appliquer. Vous pouvez modifier ou annuler via le lien dans votre email de confirmation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Combien de temps à l'avance dois-je réserver ?</h3>
                <p className="text-muted-foreground">
                  Nous recommandons de réserver au moins 2-3 jours à l'avance, surtout pour les prestations longues (extensions, chablons) ou les créneaux du week-end. Des créneaux de dernière minute sont parfois disponibles.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-2">Que se passe-t-il si j'arrive en retard ?</h3>
                <p className="text-muted-foreground">
                  Nous vous prions d'arriver à l'heure pour profiter pleinement de votre prestation. En cas de retard de plus de 15 minutes, nous nous réservons le droit de raccourcir la prestation ou de reporter le rendez-vous.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Alternative */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Card className="p-8 bg-secondary text-secondary-foreground">
            <h3 className="text-2xl font-bold mb-4">Besoin d'Aide pour Réserver ?</h3>
            <p className="mb-6 opacity-90">
              Notre équipe est disponible pour répondre à vos questions et vous aider à choisir la prestation idéale.
            </p>
            <div className="space-y-2">
              <p className="text-lg">
                <strong>Horaires du salon:</strong> Lun-Sam 10h-20h • Dim 12h-17h
              </p>
              <p>12 Rue Brantôme, Passage des Ménétriers, 75003 Paris</p>
              <p>Station Métro Etienne Marcel (Ligne 4)</p>
            </div>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Booking;
