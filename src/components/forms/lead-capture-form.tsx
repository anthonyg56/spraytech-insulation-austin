'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Loader2, CheckCircle, Phone } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { leadFormSchema, type LeadFormData } from '@/lib/validations/leads';
import { siteConfig } from '@/lib/config';

interface LeadCaptureFormProps {
  defaultService?: string;
  showServiceSelect?: boolean;
  showUrgency?: boolean;
  className?: string;
  title?: string;
  subtitle?: string;
}

async function submitLead(data: LeadFormData) {
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to submit form');
  }

  return response.json();
}

export function LeadCaptureForm({
  defaultService,
  showServiceSelect = true,
  showUrgency = false,
  className,
  title = 'Get a Free Quote',
  subtitle = "Fill out the form below and we'll get back to you within 24 hours.",
}: LeadCaptureFormProps) {
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: defaultService || '',
      message: '',
      preferredContact: 'phone',
      urgency: 'normal',
    },
  });

  const mutation = useMutation({
    mutationFn: submitLead,
    onSuccess: () => {
      toast.success('Request Submitted!', {
        description: "We'll contact you shortly.",
      });
      setIsSuccess(true);
      reset();
    },
    onError: (error: Error) => {
      toast.error('Something went wrong', {
        description: error.message,
      });
    },
  });

  const onSubmit = (data: LeadFormData) => {
    mutation.mutate(data);
  };

  // Success state
  if (isSuccess) {
    return (
      <div className={`text-center py-8 ${className}`}>
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
        <p className="text-muted-foreground mb-4">
          We&apos;ve received your request and will contact you shortly.
        </p>
        <p className="text-sm">
          Need immediate help? Call us at{' '}
          <a
            href={`tel:${siteConfig.business.phone}`}
            className="text-primary font-semibold hover:underline"
          >
            {siteConfig.business.phone}
          </a>
        </p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => setIsSuccess(false)}
        >
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <div className={className}>
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className="text-2xl font-semibold">{title}</h3>}
          {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            placeholder="John Smith"
            {...register('name')}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        {/* Phone & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone *</Label>
            <Input
              id="phone"
              placeholder="(555) 123-4567"
              type="tel"
              {...register('phone')}
            />
            {errors.phone && (
              <p className="text-sm text-destructive">{errors.phone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              placeholder="john@email.com"
              type="email"
              {...register('email')}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email.message}</p>
            )}
          </div>
        </div>

        {/* Service Selection */}
        {showServiceSelect && (
          <div className="space-y-2">
            <Label htmlFor="service">Service Needed</Label>
            <Select
              onValueChange={(value) => setValue('service', value ?? undefined)}
              defaultValue={defaultService}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                {siteConfig.services.map((service) => (
                  <SelectItem key={service.slug} value={service.slug}>
                    {service.name}
                  </SelectItem>
                ))}
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Urgency Selection */}
        {showUrgency && (
          <div className="space-y-2">
            <Label htmlFor="urgency">How urgent is this?</Label>
            <Select
              onValueChange={(value) => setValue('urgency', value as 'normal' | 'urgent' | 'emergency')}
              defaultValue="normal"
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">
                  Not urgent - schedule when convenient
                </SelectItem>
                <SelectItem value="urgent">
                  Urgent - need service today/tomorrow
                </SelectItem>
                <SelectItem value="emergency">
                  Emergency - need immediate help
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Message */}
        <div className="space-y-2">
          <Label htmlFor="message">How can we help?</Label>
          <Textarea
            id="message"
            placeholder="Describe your project or what service you need..."
            rows={4}
            {...register('message')}
          />
          {errors.message && (
            <p className="text-sm text-destructive">{errors.message.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            'Get Free Quote'
          )}
        </Button>

        {/* Phone fallback */}
        <p className="text-center text-sm text-muted-foreground">
          Or call us directly at{' '}
          <a
            href={`tel:${siteConfig.business.phone}`}
            className="text-primary font-medium hover:underline inline-flex items-center gap-1"
          >
            <Phone className="h-3 w-3" />
            {siteConfig.business.phone}
          </a>
        </p>
      </form>
    </div>
  );
}
