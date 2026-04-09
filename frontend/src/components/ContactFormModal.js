import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const ContactFormModal = ({ open, onOpenChange }) => {
  const [formData, setFormData] = useState({
    name: '',
    practice_name: '',
    specialty: '',
    num_physicians: '',
    monthly_collections: '',
    ehr_system: '',
    email: '',
    phone: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const specialties = [
    'Family Medicine',
    'Behavioral Health / Mental Health',
    'Urgent Care',
    'Orthopedics',
    'Cardiology',
    'Physical Therapy',
    'Dermatology',
    'Gastroenterology',
    'OB/GYN',
    'Psychiatry',
    'Radiology',
    'Telehealth',
    'Other',
  ];

  const collectionRanges = [
    'Under $50K',
    '$50K - $100K',
    '$100K - $250K',
    '$250K - $500K',
    '$500K - $1M',
    'Over $1M',
  ];

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${BACKEND_URL}/api/contact`, formData);
      console.log('Form submitted:', response.data);
      setSubmitted(true);
      toast.success('Form submitted successfully!');
      
      // Reset form after 3 seconds and close modal
      setTimeout(() => {
        setFormData({
          name: '',
          practice_name: '',
          specialty: '',
          num_physicians: '',
          monthly_collections: '',
          ehr_system: '',
          email: '',
          phone: '',
        });
        setSubmitted(false);
        onOpenChange(false);
      }, 3000);
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="bg-[#11213A] border border-white/10 text-white max-w-2xl max-h-[90vh] overflow-y-auto z-[9999]"
        data-testid="contact-form-modal"
        onPointerDownOutside={(e) => e.preventDefault()}
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-white">
            Get Your Free Revenue Audit
          </DialogTitle>
          <DialogDescription className="text-[#9BAECA]">
            Fill out the form below and we'll deliver your comprehensive revenue audit within 5 business days.
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div
            className="py-12 text-center"
            data-testid="submission-success-message"
          >
            <div className="w-16 h-16 bg-[#0D8C8C] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Thank You!</h3>
            <p className="text-[#9BAECA]">
              We'll deliver your free revenue audit within 5 business days.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mt-4" data-testid="contact-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name" className="text-white">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  data-testid="input-name"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  required
                  className="bg-[#0A1628] border-white/10 text-white focus:border-[#0D8C8C]"
                />
              </div>
              <div>
                <Label htmlFor="practice_name" className="text-white">
                  Practice Name *
                </Label>
                <Input
                  id="practice_name"
                  data-testid="input-practice-name"
                  value={formData.practice_name}
                  onChange={(e) => handleChange('practice_name', e.target.value)}
                  required
                  className="bg-[#0A1628] border-white/10 text-white focus:border-[#0D8C8C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="specialty" className="text-white">
                  Specialty *
                </Label>
                <Select
                  value={formData.specialty}
                  onValueChange={(value) => handleChange('specialty', value)}
                  required
                >
                  <SelectTrigger
                    className="bg-[#0A1628] border-white/10 text-white focus:border-[#0D8C8C]"
                    data-testid="select-specialty"
                  >
                    <SelectValue placeholder="Select specialty" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#11213A] border-white/10 text-white">
                    {specialties.map((specialty) => (
                      <SelectItem key={specialty} value={specialty}>
                        {specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="num_physicians" className="text-white">
                  Number of Physicians *
                </Label>
                <Input
                  id="num_physicians"
                  data-testid="input-num-physicians"
                  value={formData.num_physicians}
                  onChange={(e) => handleChange('num_physicians', e.target.value)}
                  required
                  className="bg-[#0A1628] border-white/10 text-white focus:border-[#0D8C8C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="monthly_collections" className="text-white">
                  Monthly Collections *
                </Label>
                <Select
                  value={formData.monthly_collections}
                  onValueChange={(value) => handleChange('monthly_collections', value)}
                  required
                >
                  <SelectTrigger
                    className="bg-[#0A1628] border-white/10 text-white focus:border-[#0D8C8C]"
                    data-testid="select-monthly-collections"
                  >
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#11213A] border-white/10 text-white">
                    {collectionRanges.map((range) => (
                      <SelectItem key={range} value={range}>
                        {range}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="ehr_system" className="text-white">
                  EHR/PM System *
                </Label>
                <Input
                  id="ehr_system"
                  data-testid="input-ehr-system"
                  placeholder="e.g., Epic, Athenahealth, eClinicalWorks"
                  value={formData.ehr_system}
                  onChange={(e) => handleChange('ehr_system', e.target.value)}
                  required
                  className="bg-[#0A1628] border-white/10 text-white focus:border-[#0D8C8C]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email" className="text-white">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  data-testid="input-email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  required
                  className="bg-[#0A1628] border-white/10 text-white focus:border-[#0D8C8C]"
                />
              </div>
              <div>
                <Label htmlFor="phone" className="text-white">
                  Phone Number *
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  data-testid="input-phone"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  required
                  className="bg-[#0A1628] border-white/10 text-white focus:border-[#0D8C8C]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              data-testid="submit-button"
              className="w-full bg-[#0D8C8C] text-white hover:bg-[#0A7272] transition-colors rounded-none px-6 py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Submitting...' : 'Request Free Audit'}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ContactFormModal;