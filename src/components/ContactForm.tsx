
import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { toast } from 'sonner';
import { Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const getFormSchema = (t: (key: string) => string) => z.object({
  name: z.string().min(2, { message: t('contact.form.name.error') }),
  email: z.string().email({ message: t('contact.form.email.error') }),
  subject: z.string().min(2, { message: t('contact.form.subject.error') }),
  message: z.string().min(10, { message: t('contact.form.message.error') })
});

type FormData = z.infer<typeof getFormSchema>;

const ContactForm: React.FC = () => {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<FormData>({
    resolver: zodResolver(getFormSchema(t)),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });
  
const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      // Send email using Email.js or a similar service
      const response = await fetch("https://formsubmit.co/ajax/byiringirourban20@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          _subject: `New message from portfolio: ${data.subject}`
        })
      });
      
      if (response.ok) {
        toast({
          title: t('contact.form.send.success.title'),
          description: t('contact.form.send.success.description'),
        });
        form.reset();
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error) {
      toast({
        title: t('contact.form.send.fail.title'),
        description: t('contact.form.send.fail.description'),
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h3 className="text-2xl font-semibold mb-6 text-gray-800">{t('contact.send.message')}</h3>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('contact.form.name')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('contact.form.name.placeholder')} {...field} />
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
                  <FormLabel>{t('contact.form.email')}</FormLabel>
                  <FormControl>
                    <Input placeholder={t('contact.form.email.placeholder')} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('contact.form.subject')}</FormLabel>
                <FormControl>
                  <Input placeholder={t('contact.form.subject.placeholder')} {...field} />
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
                <FormLabel>{t('contact.form.message')}</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder={t('contact.form.message.placeholder')} 
                    className="min-h-32" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
            <Button 
                        type="submit" 
                        className="w-full group" 
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 
                          t('contact.form.sending') : 
                          <>
                            {t('contact.form.send.button')}
                            <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </>
                        }
                      </Button>
        </form>
      </Form>
    </div>
  );
};

export default ContactForm;
function setIsSubmitting(arg0: boolean) {
  throw new Error('Function not implemented.');
}

