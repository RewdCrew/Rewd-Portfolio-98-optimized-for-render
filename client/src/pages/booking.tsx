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
  customDuration: z.string().optional(),
  location: z.string().min(3, 'Location must be at least 3 characters'),
  description: z.string().optional(),
  budget: z.string().optional(),
});

type BookingForm = z.infer<typeof bookingSchema>;

export default function BookingPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showCustomDuration, setShowCustomDuration] = useState(false);

  const form = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      eventType: '',
      eventDate: '',
      duration: '',
      customDuration: '',
      location: '',
      description: '',
      budget: '',
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: BookingForm) => {
      const finalDuration = data.duration === 'custom' ? data.customDuration : data.duration;
      const bookingData = {
        ...data,
        eventDate: data.eventDate, // Send as string, backend will convert
        duration: finalDuration, // Send as string, backend will convert
        budget: data.budget || undefined,
      };
      return apiRequest('POST', '/api/bookings', bookingData);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: t('booking.form.success.title'),
        description: t('booking.form.success.description'),
      });
    },
    onError: () => {
      toast({
        title: t('booking.form.error.title'),
        description: t('booking.form.error.description'),
        variant: 'destructive',
      });
    },
  });

  const eventTypes = [
    { value: 'private', labelKey: 'booking.form.eventTypes.private' },
    { value: 'corporate', labelKey: 'booking.form.eventTypes.corporate' },
    { value: 'festival', labelKey: 'booking.form.eventTypes.festival' },
    { value: 'workshop', labelKey: 'booking.form.eventTypes.workshop' },
    { value: 'recording', labelKey: 'booking.form.eventTypes.recording' },
    { value: 'other', labelKey: 'booking.form.eventTypes.other' },
  ];

  const durations = [
    { value: '30', labelKey: 'booking.form.durations.30min' },
    { value: '60', labelKey: 'booking.form.durations.1hour' },
    { value: '90', labelKey: 'booking.form.durations.1_5hour' },
    { value: '120', labelKey: 'booking.form.durations.2hours' },
    { value: '180', labelKey: 'booking.form.durations.3hours' },
    { value: 'custom', labelKey: 'booking.form.durations.custom' },
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background dark:bg-rewd-black">
        <SEOHead 
          title={t('booking.confirmed.title')}
          description={t('booking.confirmed.subtitle')}
        />
        <Navigation />
        
        <main className="pt-20">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-2xl mx-auto text-center">
              <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-8" />
              <h1 className="text-4xl font-bold mb-6 text-foreground">
                {t('booking.received.title')}
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                {t('booking.received.description')}
              </p>
              <Button 
                onClick={() => window.location.href = '/'}
                className="bg-rewd-red hover:bg-red-700"
                data-testid="button-back-home"
              >
                {t('booking.received.backHome')}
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
    <div className="min-h-screen bg-background dark:bg-rewd-black">
      <SEOHead 
        title={t('booking.title')}
        description={t('booking.subtitle')}
      />
      <Navigation />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-rewd-black text-white py-24 md:py-32">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-rewd-red/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-rewd-red/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }} />
          </div>
          
          {/* Sound wave decoration */}
          <div className="absolute inset-0 opacity-10">
            <div className="flex items-center justify-center h-full gap-1">
              {[...Array(20)].map((_, i) => (
                <div 
                  key={i}
                  className="w-1 md:w-2 bg-rewd-red rounded-full animate-pulse"
                  style={{ 
                    height: `${Math.random() * 60 + 20}%`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: `${0.8 + Math.random() * 0.4}s`
                  }}
                />
              ))}
            </div>
          </div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="inline-block mb-6">
              <span className="px-4 py-2 bg-rewd-red/20 border border-rewd-red/40 rounded-full text-sm font-medium text-rewd-red">
                Available for Bookings
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              <span className="text-white">Book </span>
              <span className="text-rewd-red">REWD</span>
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-300 leading-relaxed">
              Bring unforgettable beatbox entertainment to your event. 
              From intimate gatherings to massive festivals — let's create something amazing together.
            </p>
            
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 text-gray-400">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Quick Response</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Flexible Packages</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Professional Service</span>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Info Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="text-center p-6" data-testid="booking-info-location">
                  <MapPin className="w-10 h-10 text-rewd-red mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2 text-foreground">Based in Dalarna</h3>
                  <p className="text-muted-foreground text-sm">
                    Located in the heart of Sweden, but available for bookings worldwide
                  </p>
                </Card>
                
                <Card className="text-center p-6" data-testid="booking-info-travel">
                  <svg className="w-10 h-10 text-rewd-red mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="font-bold text-lg mb-2 text-foreground">Worldwide Availability</h3>
                  <p className="text-muted-foreground text-sm">
                    I can perform anywhere in the world — just cover travel and accommodation
                  </p>
                </Card>
                
                <Card className="text-center p-6" data-testid="booking-info-events">
                  <Star className="w-10 h-10 text-rewd-red mx-auto mb-4" />
                  <h3 className="font-bold text-lg mb-2 text-foreground">All Event Types</h3>
                  <p className="text-muted-foreground text-sm">
                    From intimate private parties to large corporate events and festivals
                  </p>
                </Card>
              </div>
              
              <div className="mt-8 text-center">
                <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="booking-info-note">
                  <span className="font-semibold text-foreground">Note:</span> For bookings outside of Sweden, 
                  please include travel expenses and accommodation in your budget. 
                  I'm happy to discuss arrangements that work for your event!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-6 text-foreground">
                  {t('booking.request.title')}
                </h2>
                <p className="text-muted-foreground">
                  {t('booking.request.description')}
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
                              <FormLabel>{t('booking.form.name')}</FormLabel>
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
                              <FormLabel>{t('booking.form.email')}</FormLabel>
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
                              <FormLabel>{t('booking.form.phone')}</FormLabel>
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
                              <FormLabel>{t('booking.form.eventType')}</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger data-testid="select-event-type">
                                    <SelectValue placeholder={t('booking.form.selectEventType')} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {eventTypes.map((type) => (
                                    <SelectItem key={type.value} value={type.value}>
                                      {t(type.labelKey)}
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
                              <FormLabel>{t('booking.form.eventDate')}</FormLabel>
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
                              <FormLabel>{t('booking.form.duration')}</FormLabel>
                              <Select 
                                onValueChange={(value) => {
                                  field.onChange(value);
                                  setShowCustomDuration(value === 'custom');
                                }} 
                                defaultValue={field.value}
                              >
                                <FormControl>
                                  <SelectTrigger data-testid="select-duration">
                                    <SelectValue placeholder={t('booking.form.selectDuration')} />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {durations.map((duration) => (
                                    <SelectItem key={duration.value} value={duration.value}>
                                      {t(duration.labelKey)}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {showCustomDuration && (
                        <FormField
                          control={form.control}
                          name="customDuration"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t('booking.form.customDuration')}</FormLabel>
                              <FormControl>
                                <Input 
                                  type="number" 
                                  min="1"
                                  {...field} 
                                  placeholder={t('booking.form.customDurationPlaceholder')}
                                  data-testid="input-custom-duration" 
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}

                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('booking.form.location')}</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder={t('booking.form.locationPlaceholder')} data-testid="input-location" />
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
                            <FormLabel>{t('booking.form.budget')}</FormLabel>
                            <FormControl>
                              <Input type="number" {...field} placeholder={t('booking.form.optional')} data-testid="input-budget" />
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
                            <FormLabel>{t('booking.form.description')}</FormLabel>
                            <FormControl>
                              <Textarea 
                                {...field} 
                                placeholder={t('booking.form.descriptionPlaceholder')}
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
                          ? t('booking.form.submitting')
                          : t('booking.form.submit')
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