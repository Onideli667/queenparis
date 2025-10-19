import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const Testimonials = () => {
  const imageTestimonials = [
    {
      image: "/Image/Queen_paris_Assets/Testimonials/Testimonial-1.jpg",
      rating: 5,
      text: "Un travail exceptionnel ! Les extensions sont parfaites.",
      author: "Sophie M.",
    },
    {
      image: "/Image/Queen_paris_Assets/Testimonials/Testimonial-2.jpg",
      rating: 5,
      text: "Créativité au top, j'adore mon nail art personnalisé.",
      author: "Marie L.",
    },
    {
      image: "/Image/Queen_paris_Assets/Testimonials/Testimonial-3.jpg",
      rating: 5,
      text: "Très professionnelles et à l'écoute. Je recommande !",
      author: "Emma R.",
    },
    {
      image: "/Image/Queen_paris_Assets/Testimonials/Testimonial-4.jpg",
      rating: 5,
      text: "Le baby boomer est sublime, exactement ce que je voulais.",
      author: "Julie P.",
    },
    {
      image: "/Image/Queen_paris_Assets/Testimonials/Testimonial-5.jpg",
      rating: 5,
      text: "Salon accueillant, travail soigné. Mes ongles tiennent parfaitement.",
      author: "Claire D.",
    },
    {
      image: "/Image/Queen_paris_Assets/Testimonials/Testimonial-6.jpg",
      rating: 4,
      text: "Très bonne prestation, j'y retourne régulièrement.",
      author: "Léa B.",
    },
  ];

  const videoTestimonials = [7, 8, 9, 10, 11, 12];

  const textTestimonials = [
    {
      rating: 5,
      text: "Bin et Hélène sont incroyables ! Elles ont su exactement quelle forme donner à mes ongles pour affiner mes mains. Le résultat est bluffant.",
      author: "Amélie T.",
      service: "Extensions Gel Acrylique",
    },
    {
      rating: 5,
      text: "Premier essai de manucure pour homme, et je suis conquis ! Service rapide pendant ma pause déjeuner, équipe super pro.",
      author: "Thomas K.",
      service: "Beauté des Mains Messieurs",
    },
    {
      rating: 5,
      text: "Je ne peux plus me passer de Queen Paris ! La qualité est toujours au rendez-vous, mes ongles tiennent 3-4 semaines sans problème.",
      author: "Camille F.",
      service: "Remplissage Gel Liquide",
    },
    {
      rating: 4,
      text: "Très bon salon, ambiance conviviale. Les prothésistes prennent le temps d'écouter et de conseiller. Petit bémol sur l'attente parfois.",
      author: "Sarah N.",
      service: "Pose Gel-X",
    },
    {
      rating: 5,
      text: "Le nail art est une véritable œuvre d'art ! Hélène a créé un design unique qui correspond parfaitement à ma personnalité.",
      author: "Anaïs V.",
      service: "Nail Art Personnalisé",
    },
    {
      rating: 5,
      text: "Ouvert le dimanche, c'est parfait pour moi ! Les tarifs sont transparents et le paiement sur place est très pratique.",
      author: "Lucie M.",
      service: "Beauté des Mains + Semi-permanent",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/40" />
        <img
          src="/Image/Queen_paris_Assets/Testimonials/Testimonial-1.jpg"
          alt="Témoignages Queen Paris"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">Témoignages</h1>
          <p className="text-xl text-foreground/90">L'avis de nos clientes</p>
        </div>
      </section>

      {/* Rating Overview */}
      <section className="py-12 px-4 bg-primary/5">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-8 h-8 fill-primary text-primary" />
            ))}
          </div>
          <p className="text-3xl font-bold mb-2">4.6/5</p>
          <p className="text-muted-foreground">Basé sur 142+ avis vérifiés</p>
        </div>
      </section>

      {/* Image Testimonials Carousel */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Nos Réalisations en Images</h2>
          <Carousel className="w-full">
            <CarouselContent>
              {imageTestimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <Card>
                    <CardContent className="p-0">
                      <div className="aspect-square overflow-hidden rounded-t-lg">
                        <img
                          src={testimonial.image}
                          alt={`Témoignage ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex mb-2">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                          ))}
                        </div>
                        <p className="text-muted-foreground mb-2">{testimonial.text}</p>
                        <p className="font-medium">- {testimonial.author}</p>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Text Testimonials */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Ce Que Disent Nos Clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {textTestimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold">{testimonial.author}</p>
                    <p className="text-sm text-primary">{testimonial.service}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Témoignages Vidéo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {videoTestimonials.map((num) => (
              <div key={num} className="rounded-lg overflow-hidden shadow-lg bg-card">
                <video
                  controls
                  className="w-full aspect-[9/16] object-cover"
                  poster="/Image/Queen_paris_Assets/Testimonials/Testimonial-1.jpg"
                >
                  <source src={`/Image/Queen_paris_Assets/Testimonials/Testimonial-${num}.mp4`} type="video/mp4" />
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Share Experience CTA */}
      <section className="py-16 px-4 bg-secondary text-secondary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Partagez Votre Expérience</h2>
          <p className="text-lg mb-8 opacity-90">
            Vous avez apprécié nos services ? Laissez-nous un avis pour aider d'autres personnes à nous découvrir !
          </p>
          <a
            href="https://www.instagram.com/queen_paris75003/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-background text-foreground px-8 py-4 rounded-md font-medium hover:opacity-90 transition-opacity"
          >
            Laisser un Avis
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Testimonials;
