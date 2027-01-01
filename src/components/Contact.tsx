'use client'

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import emailjs from "@emailjs/browser";
import { trackEvent } from "@/lib/analytics";
import { useRef, useState } from "react";
import Recaptcha, { type RecaptchaHandle } from "@/components/Recaptcha";
import Honeypot from "@/components/Honeypot";

const formSchema = z.object({
  website: z.string().optional(), // honeypot
  name: z.string().trim().min(2, { message: "Le nom doit contenir au moins 2 caractères" }).max(100),
  email: z.string().trim().email({ message: "Adresse email invalide" }).max(255),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  message: z.string().trim().min(10, { message: "Le message doit contenir au moins 10 caractères" }).max(1000),
});

const Contact = () => {
  const { toast } = useToast();
  const recaptchaRef = useRef<RecaptchaHandle>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      website: "",
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    // Bot détecté par le honeypot : on simule un succès sans rien envoyer.
    if (values.website) {
      toast({
        title: "Message envoyé !",
        description: "Merci pour votre intérêt. Je vous recontacterai rapidement.",
      });
      form.reset();
      return;
    }

    if (!captchaToken) {
      toast({
        title: "Vérification requise",
        description: "Merci de cocher la case « Je ne suis pas un robot ».",
        variant: "destructive",
      });
      return;
    }

    try {
      const SERVICE_ID = "service_af8lfrq";
      const TEMPLATE_ID = "template_etivnz8";
      const PUBLIC_KEY = "fiW-E1g_xGIAu6iAv";

      const formattedMessage = values.phone
        ? `Téléphone : ${values.phone}\n\n${values.message}`
        : values.message;

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: values.name,
          from_email: values.email,
          message: formattedMessage,
          to_name: "Proto Architecture",
          "g-recaptcha-response": captchaToken,
        },
        PUBLIC_KEY
      );

      trackEvent({
        category: "Form",
        action: "Submit Contact Form",
        label: "Contact Page",
      });

      toast({
        title: "Message envoyé !",
        description: "Merci pour votre intérêt. Je vous recontacterai rapidement.",
      });
      form.reset();

    } catch (error) {
      console.error("Erreur d'envoi", error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer ou envoyer un email direct.",
        variant: "destructive",
      });
    } finally {
      // Un jeton reCAPTCHA n'est valable qu'une fois : on réinitialise après chaque tentative.
      recaptchaRef.current?.reset();
    }
  };

  return (
    <section id="contact" className="pt-12 pb-32 bg-background">
      <div className="container mx-auto px-8">
        {/* Header */}
        <div className="max-w-4xl mb-20">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-accent-text mb-6 block">
            Contact
          </span>
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter leading-tight mb-8 text-balance">
            Démarrons<br />votre projet
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left: Information */}
          <div className="space-y-12">
            <p className="text-xl text-muted-foreground leading-relaxed">
              Vous envisagez la rénovation de votre appartement ou maison à Lyon ou en Rhône-Alpes ?
              <br />
              Que vous soyez en phase de réflexion, en recherche d'un bien à rénover, ou prêt à lancer les travaux, échangeons sur votre projet.
            </p>

            <div className="space-y-8">
              <div>
                <h3 className="text-xs uppercase tracking-widest font-semibold mb-3 text-muted-foreground">Email</h3>
                <a
                  href="mailto:mail@proto-architecture.fr"
                  className="text-lg hover:text-accent-text transition-colors block"
                  onClick={() => trackEvent({ category: "Contact", action: "Click Email", label: "Contact Section Email" })}
                >
                  mail@proto-architecture.fr
                </a>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest font-semibold mb-3 text-muted-foreground">Téléphone</h3>
                <a
                  href="tel:+33782156364"
                  className="text-lg hover:text-accent-text transition-colors block"
                  onClick={() => trackEvent({ category: "Contact", action: "Click Phone", label: "Contact Section Phone" })}
                >
                  07 82 15 63 64
                </a>
              </div>

              <div>
                <h3 className="text-xs uppercase tracking-widest font-semibold mb-3 text-muted-foreground">Localisation</h3>
                <p className="text-lg">
                  Lyon & Auvergne-Rhône-Alpes <br />
                  ouvert à des missions partout en France.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="border-2 border-border p-8 bg-muted/20">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="relative space-y-6">
                <Honeypot registration={form.register("website")} />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest font-semibold">Nom</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Votre nom"
                          {...field}
                          className="border-2 border-border focus:border-foreground transition-colors bg-background"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest font-semibold">Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="votre@email.com"
                          {...field}
                          className="border-2 border-border focus:border-foreground transition-colors bg-background"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest font-semibold">
                        Téléphone
                        <span className="text-muted-foreground font-normal normal-case tracking-normal ml-2">(optionnel)</span>
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          placeholder="06 00 00 00 00"
                          {...field}
                          className="border-2 border-border focus:border-foreground transition-colors bg-background"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-widest font-semibold">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Parlez-nous de votre projet..."
                          className="min-h-[150px] resize-none border-2 border-border focus:border-foreground transition-colors bg-background"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Recaptcha ref={recaptchaRef} onChange={setCaptchaToken} />

                <Button
                  type="submit"
                  size="lg"
                  disabled={form.formState.isSubmitting}
                  className="w-full font-semibold uppercase tracking-wider"
                >
                  Envoyer le message
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
