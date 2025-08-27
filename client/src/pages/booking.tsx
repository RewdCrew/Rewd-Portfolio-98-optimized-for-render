import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { Calendar, Clock, MapPin, Users, Star, CheckCircle } from 'lucide-react';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { BackToTop } from '@/components/back-to-top';
import { SEOHead } from '@/components/seo-head';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { useLanguage } from '@/hooks/use-language';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  eventType: z.string().min(1, 'Please select an event type'),
  eventDate: z.string().min(1, 'Please select a date'),
  duration: z.string().min(1, 'Please select duration'),
  location: z.string().min(3, 'Location must be at least 3 characters'),
  description: z.string().optional(),
  budget: z.string().optional(),
});

type BookingForm = z.infer<typeof bookingSchema>;

export default function BookingPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      eventType: '',
      eventDate: '',
      duration: '',
      location: '',
      description: '',
      budget: '',
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: BookingForm) => {
      const bookingData = {
        ...data,
        eventDate: new Date(data.eventDate).toISOString(),
        duration: parseInt(data.duration),
        budget: data.budget ? parseFloat(data.budget) : null,
      };
      return apiRequest('POST', '/api/bookings', bookingData);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: t({ en: 'Booking Request Sent!', sv: 'Bokningsförfrågan Skickad!' }),
        description: t({ 
          en: 'Thank you for your interest! I\'ll get back to you within 24 hours.',
          sv: 'Tack för ditt intresse! Jag hör av mig inom 24 timmar.'
        }),
      });
    },
    onError: () => {
      toast({
        title: t({ en: 'Error', sv: 'Fel' }),
        description: t({ 
          en: 'Failed to send booking request. Please try again.',
          sv: 'Kunde inte skicka bokningsförfrågan. Försök igen.'
        }),
        variant: 'destructive',
      });
    },
  });

  const eventTypes = [
    { value: 'private', label: { en: 'Private Event', sv: 'Privat Evenemang' } },
    { value: 'corporate', label: { en: 'Corporate Event', sv: 'Företagsevenemang' } },
    { value: 'festival', label: { en: 'Festival/Competition', sv: 'Festival/Tävling' } },
    { value: 'workshop', label: { en: 'Workshop/Lesson', sv: 'Workshop/Lektion' } },
    { value: 'recording', label: { en: 'Recording Session', sv: 'Inspelningssession' } },
    { value: 'other', label: { en: 'Other', sv: 'Annat' } },
  ];

  const durations = [
    { value: '30', label: { en: '30 minutes', sv: '30 minuter' } },
    { value: '60', label: { en: '1 hour', sv: '1 timme' } },
    { value: '90', label: { en: '1.5 hours', sv: '1,5 timme' } },
    { value: '120', label: { en: '2 hours', sv: '2 timmar' } },
    { value: '180', label: { en: '3 hours', sv: '3 timmar' } },
    { value: 'custom', label: { en: 'Custom', sv: 'Anpassad' } },
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <SEOHead 
          title={t({ en: 'Booking Confirmed - REWD', sv: 'Bokning Bekräftad - REWD' })}
          description={t({ 
            en: 'Thank you for your booking request! REWD will contact you soon.',
            sv: 'Tack för din bokningsförfrågan! REWD kommer att kontakta dig snart.'
          })}
        />
        <Navigation />
        
        <main className="pt-20">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-2xl mx-auto text-center">
              <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-8" />
              <h1 className="text-4xl font-bold mb-6">
                {t({ en: 'Booking Request Received!', sv: 'Bokningsförfrågan Mottagen!' })}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {t({ 
                  en: 'Thank you for your interest in booking REWD! Your request has been sent and you\'ll receive a response within 24 hours.',
                  sv: 'Tack för ditt intresse att boka REWD! Din förfrågan har skickats och du får svar inom 24 timmar.'
                })}
              </p>
              <Button 
                onClick={() => window.location.href = '/'}
                className="bg-rewd-red hover:bg-red-700"
                data-testid="button-back-home"
              >
                {t({ en: 'Back to Home', sv: 'Tillbaka till Hem' })}
              </Button>
            </div>
          </div>
        </main>

        <BackToTop />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <SEOHead 
        title={t({ en: 'Book REWD - Professional Beatboxing Services', sv: 'Boka REWD - Professionella Beatbox-tjänster' })}
        description={t({ 
          en: 'Book REWD for your next event. Professional beatboxing performances for private events, corporate functions, festivals, and more.',
          sv: 'Boka REWD för ditt nästa evenemang. Professionella beatbox-föreställningar för privata evenemang, företagsfunktioner, festivaler och mer.'
        })}
      />
      <Navigation />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-rewd-black to-gray-900 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">
              {t({ en: 'Book REWD', sv: 'Boka REWD' })}
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              {t({ 
                en: 'Ready to elevate your event with world-class beatboxing? Let\'s create an unforgettable experience together.',
                sv: 'Redo att höja ditt evenemang med beatboxing i världsklass? Låt oss skapa en oförglömlig upplevelse tillsammans.'
              })}
            </p>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-6">
                {t({ en: 'Services & Pricing', sv: 'Tjänster & Priser' })}
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                {t({ 
                  en: 'Professional beatboxing services tailored to your event needs',
                  sv: 'Professionella beatbox-tjänster anpassade efter dina evenemangsbehov'
                })}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <Users className="w-8 h-8" />,
                  title: { en: 'Private Events', sv: 'Privata Evenemang' },
                  description: { en: 'Birthdays, weddings, private parties', sv: 'Födelsedagar, bröllop, privata fester' },
                  price: { en: 'From 3,000 SEK', sv: 'Från 3 000 SEK' },
                },
                {
                  icon: <Star className="w-8 h-8" />,
                  title: { en: 'Corporate Events', sv: 'Företagsevenemang' },
                  description: { en: 'Team building, product launches, conferences', sv: 'Teambuilding, produktlanseringar, konferenser' },
                  price: { en: 'From 5,000 SEK', sv: 'Från 5 000 SEK' },
                },
                {
                  icon: <Calendar className="w-8 h-8" />,
                  title: { en: 'Festivals & Competitions', sv: 'Festivaler & Tävlingar' },
                  description: { en: 'Music festivals, beatbox battles, showcases', sv: 'Musikfestivaler, beatbox-battles, showcases' },
                  price: { en: 'Custom pricing', sv: 'Anpassad prissättning' },
                },
              ].map((service, index) => (
                <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="text-rewd-red mb-4">{service.icon}</div>
                    <CardTitle className="text-xl">{t(service.title)}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{t(service.description)}</p>
                    <p className="text-lg font-bold text-rewd-red">{t(service.price)}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-6">
                  {t({ en: 'Request a Booking', sv: 'Begär en Bokning' })}
                </h2>
                <p className="text-gray-600">
                  {t({ 
                    en: 'Fill out the form below and I\'ll get back to you with a custom quote within 24 hours.',
                    sv: 'Fyll i formuläret nedan så hör jag av mig med en anpassad offert inom 24 timmar.'
                  })}
                </p>
              </div>

              <Card className="shadow-xl">
                <CardContent className="p-8">
                  <Form {...form}>
                    <form 
                      onSubmit={form.handleSubmit((data) => mutation.mutate(data))}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t({ en: 'Full Name', sv: 'Fullständigt Namn' })}</FormLabel>
                              <FormControl>
                                <Input {...field} data-testid="input-name" />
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
                              <FormLabel>{t({ en: 'Email', sv: 'E-post' })}</FormLabel>
                              <FormControl>
                                <Input type="email" {...field} data-testid="input-email" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t({ en: 'Phone (Optional)', sv: 'Telefon (Valfritt)' })}</FormLabel>
                              <FormControl>
                                <Input {...field} data-testid="input-phone" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="eventType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t({ en: 'Event Type', sv: 'Typ av Evenemang' })}</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-event-type">
                                    <SelectValue placeholder={t({ en: 'Select event type', sv: 'Välj typ av evenemang' })} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {eventTypes.map((type) => (
                                    <SelectItem key={type.value} value={type.value}>
                                      {t(type.label)}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="eventDate"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t({ en: 'Event Date', sv: 'Datum för Evenemang' })}</FormLabel>
                              <FormControl>
                                <Input type="date" {...field} data-testid="input-event-date" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="duration"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t({ en: 'Duration', sv: 'Varaktighet' })}</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-duration">
                                    <SelectValue placeholder={t({ en: 'Select duration', sv: 'Välj varaktighet' })} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {durations.map((duration) => (
                                    <SelectItem key={duration.value} value={duration.value}>
                                      {t(duration.label)}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t({ en: 'Event Location', sv: 'Plats för Evenemang' })}</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder={t({ en: 'City, venue, or address', sv: 'Stad, lokal eller adress' })} data-testid="input-location" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="budget"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t({ en: 'Budget (SEK)', sv: 'Budget (SEK)' })}</FormLabel>
                            <FormControl>
                              <Input type="number" {...field} placeholder={t({ en: 'Optional', sv: 'Valfritt' })} data-testid="input-budget" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t({ en: 'Event Description', sv: 'Beskrivning av Evenemang' })}</FormLabel>
                            <FormControl>
                              <Textarea 
                                {...field} 
                                placeholder={t({ 
                                  en: 'Tell me more about your event, audience, and any specific requirements...',
                                  sv: 'Berätta mer om ditt evenemang, publik och eventuella specifika krav...'
                                })}
                                className="min-h-[120px]"
                                data-testid="textarea-description"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        className="w-full bg-rewd-red hover:bg-red-700 text-white py-3 text-lg"
                        disabled={mutation.isPending}
                        data-testid="button-submit-booking"
                      >
                        {mutation.isPending 
                          ? t({ en: 'Sending Request...', sv: 'Skickar Förfrågan...' })
                          : t({ en: 'Send Booking Request', sv: 'Skicka Bokningsförfrågan' })
                        }
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <BackToTop />
      <Footer />
    </div>
  );
}