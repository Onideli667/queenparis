import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Palette, Users, MapPin } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Écoute & Bien-être",
      description: "Nous prenons le temps de comprendre vos besoins pour adapter nos services à vos attentes.",
    },
    {
      icon: Palette,
      title: "Créativité",
      description: "Chaque ongle est une toile. Nos palettes de couleurs permettent des combinaisons infinies.",
    },
    {
      icon: Users,
      title: "Inclusivité",
      description: "Nos services s'adressent à tous : femmes, hommes, tous styles confondus.",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/40" />
        <img
          src="/Image/Queen_paris_Assets/Presentation/Presentation-2.jpg"
          alt="À Propos Queen Paris"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
        />
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">À Propos de Queen Paris</h1>
          <p className="text-xl text-foreground/90">Notre Histoire, Nos Valeurs</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold mb-6">L'Histoire de Queen Paris</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Vous rêvez d'ongles sublimes qui magnifieront vos mains ? Confiez vos dix doigts à l'équipe de Queen Paris. 
              Situé dans le 3e arrondissement de Paris, notre salon de manucure vous accueille du lundi au samedi, de 10h à 20h, 
              dans le charmant passage des Ménétriers, et le dimanche de 12h à 17h.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Pratique, vous n'avez plus besoin de courir pour prendre un rendez-vous. Réservez en ligne 24/7 et profitez 
              d'une confirmation instantanée.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Prothésistes Ongulaires</h2>
            <p className="text-muted-foreground text-lg">L'équipe qui fait briller vos ongles</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10">
                  <img
                    src="/Image/Queen_paris_Assets/Presentation/Presentation-4.png"
                    alt="Bin - Prothésiste Ongulaire"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-semibold mb-2">Bin</h3>
                <p className="text-primary font-medium mb-4">Prothésiste Ongulaire</p>
                <p className="text-muted-foreground">
                  Experte en gel acrylique et extensions, Bin apporte sa précision et son savoir-faire 
                  pour des ongles parfaits et durables.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 text-center">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-primary/10">
                  <img
                    src="/Image/Queen_paris_Assets/Presentation/Presentation-5.png"
                    alt="Hélène - Prothésiste Ongulaire"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-semibold mb-2">Hélène</h3>
                <p className="text-primary font-medium mb-4">Prothésiste Ongulaire</p>
                <p className="text-muted-foreground">
                  Spécialiste des designs créatifs et du nail art, Hélène transforme vos idées 
                  en véritables œuvres d'art sur vos ongles.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Bin et Hélène, vos prothésistes ongulaires, font de Queen Paris un salon convivial où douceur rime avec 
              professionnalisme. Très à l'écoute, elles savent quelle forme d'ongles s'adaptera à vos doigts, pour amincir 
              vos mains ou apporter de la longueur à des doigts courts. Elles sont également très créatives. 
              Que vous veniez pour une manucure avec vernis ou la pose de faux ongles, leurs palettes de couleurs 
              permettent de jolies combinaisons pour faire de vos ongles des ongles uniques, comme vous. 
              Osez les motifs pour vous démarquer et attirer les regards sur vos mains.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nos Valeurs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index}>
                  <CardContent className="p-8 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Men's Services Section */}
      <section className="py-16 px-4 bg-secondary text-secondary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Messieurs, On Pense À Vous !</h2>
          <p className="text-lg leading-relaxed opacity-90">
            Monsieur, le salon de manucure Queen Paris à Paris pense à vous en vous proposant manucure et 
            pédicure. En 30 minutes, vous allez avoir les mains douces et les ongles nets. Pourquoi ne pas profiter 
            de votre pause-déjeuner pour un soin et une mise en beauté de vos pieds ? Ils seront parfaits avant 
            votre prochaine séance de natation.
          </p>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card>
            <CardContent className="p-8">
              <div className="flex items-start space-x-4">
                <MapPin className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-semibold mb-4">Notre Emplacement</h3>
                  <p className="text-muted-foreground mb-4">
                    Niché dans le charmant passage des Ménétriers, au cœur du Marais, Queen Paris est facilement 
                    accessible depuis la station de métro Etienne Marcel (Ligne 4), à seulement 2 minutes à pied.
                  </p>
                  <div className="space-y-2">
                    <p className="font-medium">12 Rue Brantôme</p>
                    <p className="font-medium">Passage des Ménétriers</p>
                    <p className="font-medium">75003 Paris</p>
                    <p className="text-sm text-muted-foreground mt-4">
                      Proche du Centre Pompidou et des commerces du Marais
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default About;
