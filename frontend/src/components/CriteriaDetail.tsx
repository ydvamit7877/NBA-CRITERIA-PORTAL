import { useState, useEffect } from 'react';
import { X, Award, FileText, CheckCircle, AlertCircle, UserPlus, Send } from 'lucide-react';
import { supabase, Criteria } from '../lib/supabase';
import { apiService } from '../services/api';

interface CriteriaDetailProps {
  criteria: Criteria;
  onClose: () => void;
}

interface ApplicationFormData {
  name: string;
  email: string;
  phone: string;
  institute: string;
  marks: string;
  collegeName: string;
  subject: string;
}

export default function CriteriaDetail({ criteria, onClose }: CriteriaDetailProps) {
  const [formData, setFormData] = useState<ApplicationFormData>({
    name: '',
    email: '',
    phone: '',
    institute: '',
    marks: '',
    collegeName: '',
    subject: criteria.title
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Update subject when criteria changes
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      subject: criteria.title
    }));
  }, [criteria]);

  const handleApplyClick = () => {
    // Scroll to application form
    const formElement = document.getElementById('application-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await apiService.submitApplication({
        ...formData,
        criteriaTitle: criteria.title
      });

      if (response.success) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          institute: '',
          marks: '',
          collegeName: '',
          subject: criteria.title
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    }

    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const percentage = ((criteria.institute_marks / criteria.total_marks) * 100).toFixed(1);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 overflow-y-auto animate-fade-in">
      <div className="min-h-screen px-4 py-8">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-in-bottom">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 md:p-12">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h1 className="text-3xl md:text-4xl font-bold mb-4 animate-slide-in-left">
                    {criteria.title}
                  </h1>
                  <p className="text-xl text-blue-100 animate-fade-in-delay">
                    {criteria.description}
                  </p>
                  
                  {/* Top Apply Now Button */}
                  <button
                    onClick={handleApplyClick}
                    className="mt-6 inline-flex items-center px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
                  >
                    <UserPlus className="mr-2" size={24} />
                    Apply Now for {criteria.title}
                  </button>
                </div>
                <Award className="hidden md:block" size={80} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 animate-slide-in-left">
                  <p className="text-blue-200 text-sm mb-1">Achievement Score</p>
                  <p className="text-3xl font-bold">{criteria.institute_marks}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 animate-fade-in-delay">
                  <p className="text-blue-200 text-sm mb-1">Total Marks</p>
                  <p className="text-3xl font-bold">{criteria.total_marks}</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 animate-slide-in-right">
                  <p className="text-blue-200 text-sm mb-1">Percentage</p>
                  <p className="text-3xl font-bold">{percentage}%</p>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="animate-slide-in-left">
                  <div className="flex items-center mb-4">
                    <AlertCircle className="text-blue-600 mr-3" size={28} />
                    <h2 className="text-2xl font-bold text-gray-800">Cutoff Information</h2>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-6">
                    <p className="text-gray-700 leading-relaxed">{criteria.cutoff_info}</p>
                  </div>
                </div>

                <div className="animate-slide-in-right">
                  <div className="flex items-center mb-4">
                    <FileText className="text-blue-600 mr-3" size={28} />
                    <h2 className="text-2xl font-bold text-gray-800">Requirements</h2>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <ul className="space-y-3">
                      {criteria.requirements.split(',').map((req, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={20} />
                          <span className="text-gray-700">{req.trim()}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bottom Apply Now Button */}
              <div className="px-8 pb-6">
                <button
                  onClick={handleApplyClick}
                  className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
                >
                  <UserPlus className="mr-2" size={24} />
                  Apply Now for {criteria.title}
                </button>
              </div>

              <div id="application-form" className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-8 animate-fade-in-delay-2">
                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                  <Send className="mr-3 text-blue-600" size={28} />
                  Application Form
                </h2>

                {submitStatus === 'success' && (
                  <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center animate-fade-in">
                    <CheckCircle className="text-green-600 mr-3" size={24} />
                    <p className="text-green-800 font-medium">Application submitted successfully! We'll contact you within 24 hours.</p>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center animate-fade-in">
                    <AlertCircle className="text-red-600 mr-3" size={24} />
                    <p className="text-red-800 font-medium">Something went wrong. Please try again.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="Enter your email"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="Enter your phone number"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Current Institute</label>
                      <input
                        type="text"
                        name="institute"
                        value={formData.institute}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="Enter your current institute"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Academic Marks/CGPA</label>
                      <input
                        type="text"
                        name="marks"
                        value={formData.marks}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="e.g., 85% or 8.5 CGPA"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">College Name</label>
                      <input
                        type="text"
                        name="collegeName"
                        value={formData.collegeName}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="Enter your college name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Subject/Program Applied For *</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    >
                      <option value="">Select a subject</option>
                      <option value="Excellence in Education">Excellence in Education</option>
                      <option value="World-Class Infrastructure">World-Class Infrastructure</option>
                      <option value="Expert Faculty">Expert Faculty</option>
                      <option value="Outstanding Placements">Outstanding Placements</option>
                      <option value="Research & Innovation">Research & Innovation</option>
                      <option value="Student Support">Student Support</option>
                      <option value="Community Engagement">Community Engagement</option>
                      <option value="Quality Assurance">Quality Assurance</option>
                      <option value="Governance & Management">Governance & Management</option>
                      <option value="Continuous Improvement">Continuous Improvement</option>
                    </select>
                  </div>

                  <div className="flex gap-4 pt-6">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
