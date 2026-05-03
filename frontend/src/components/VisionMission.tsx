import { Target, Eye, Award, Users } from 'lucide-react';

export default function VisionMission() {
  return (
    <section id="vision-mission" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="animate-slide-in-left">
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 rounded-full p-4 mr-4">
                <Eye className="text-blue-600" size={40} />
              </div>
              <h2 className="text-4xl font-bold text-gray-800">Our Vision</h2>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                To be a globally recognized center of excellence in education, fostering innovation, research, and holistic development that transforms lives and contributes to societal progress.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We aspire to create leaders who are technically competent, ethically strong, and socially responsible, capable of addressing global challenges with innovative solutions.
              </p>
            </div>
          </div>

          <div className="animate-slide-in-right">
            <div className="flex items-center mb-6">
              <div className="bg-green-100 rounded-full p-4 mr-4">
                <Target className="text-green-600" size={40} />
              </div>
              <h2 className="text-4xl font-bold text-gray-800">Our Mission</h2>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <Award className="text-green-600 mr-3 mt-1 flex-shrink-0" size={24} />
                  <p className="text-gray-700">Provide quality education with industry-relevant curriculum and world-class infrastructure</p>
                </li>
                <li className="flex items-start">
                  <Award className="text-green-600 mr-3 mt-1 flex-shrink-0" size={24} />
                  <p className="text-gray-700">Foster research, innovation, and entrepreneurship among students and faculty</p>
                </li>
                <li className="flex items-start">
                  <Award className="text-green-600 mr-3 mt-1 flex-shrink-0" size={24} />
                  <p className="text-gray-700">Develop ethical, socially responsible professionals committed to sustainable development</p>
                </li>
                <li className="flex items-start">
                  <Award className="text-green-600 mr-3 mt-1 flex-shrink-0" size={24} />
                  <p className="text-gray-700">Create strong industry partnerships for enhanced employability and career growth</p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-8 text-white text-center transform hover:scale-105 transition-all animate-fade-in-delay shadow-lg">
            <Users size={48} className="mx-auto mb-4" />
            <h3 className="text-5xl font-bold mb-2">10,000+</h3>
            <p className="text-blue-100 text-lg">Students Enrolled</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-8 text-white text-center transform hover:scale-105 transition-all animate-fade-in-delay-2 shadow-lg">
            <Award size={48} className="mx-auto mb-4" />
            <h3 className="text-5xl font-bold mb-2">500+</h3>
            <p className="text-green-100 text-lg">Expert Faculty</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-8 text-white text-center transform hover:scale-105 transition-all animate-fade-in-delay-3 shadow-lg">
            <Target size={48} className="mx-auto mb-4" />
            <h3 className="text-5xl font-bold mb-2">85%+</h3>
            <p className="text-purple-100 text-lg">Placement Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
