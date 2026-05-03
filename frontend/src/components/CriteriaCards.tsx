
import { useEffect, useState } from 'react';
import { ChevronRight, Award, BookOpen, Target, Users, Building, TrendingUp, GraduationCap, Heart, Shield, UserPlus } from 'lucide-react';
import ApplicationPopup from './ApplicationPopup';

interface Criteria {
  id: string;
  title: string;
  description: string;
  total_marks: number;
  institute_marks: number;
  cutoff_info: string;
  requirements: string;
  created_at: string;
}

interface CriteriaCardsProps {
  onCardClick: (criteria: Criteria) => void;
}

const icons = [Award, BookOpen, Target, Users, Building, TrendingUp, GraduationCap, Heart, Shield, Award];


export default function CriteriaCards({ onCardClick }: CriteriaCardsProps) {
  const [criteria, setCriteria] = useState<Criteria[]>([]);
  const [visibleCards, setVisibleCards] = useState<boolean[]>([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [selectedCriteria, setSelectedCriteria] = useState<Criteria | null>(null);

  useEffect(() => {
    const hardcodedCriteria: Criteria[] = [
      {
        id: "1",
        title: "Faculty Information and Contributions",
        description: "Comprehensive evaluation of faculty qualifications, research contributions, publications, and professional achievements.",
        total_marks: 200,
        institute_marks: 151.55,
        cutoff_info: "Minimum 120 marks required for accreditation consideration.",
        requirements: "Qualified faculty, research publications, patents, industry experience.",
        created_at: "2025-12-21",
      },
      {
        id: "2",
        title: "Students Performance",
        description: "Analysis of student academic performance, placements, higher studies, and overall learning outcomes.",
        total_marks: 150,
        institute_marks: 106.97,
        cutoff_info: "Minimum 90 marks required.",
        requirements: "Student results, placement records, progression to higher education.",
        created_at: "2025-12-21",
      },
      {
        id: "3",
        title: "Governance, Institutional Support and Financial Resources",
        description: "Assessment of governance structure, institutional support mechanisms, and financial resources.",
        total_marks: 120,
        institute_marks: 120,
        cutoff_info: "Full marks achieved – Excellent performance.",
        requirements: "Transparent governance, financial stability, institutional policies.",
        created_at: "2025-12-21",
      },
      {
        id: "4",
        title: "Program Curriculum and Teaching-Learning Processes",
        description: "Assessment of curriculum design, delivery methods, and teaching-learning processes.",
        total_marks: 120,
        institute_marks: 120,
        cutoff_info: "100% achievement.",
        requirements: "Outcome-based curriculum, modern pedagogy, continuous evaluation.",
        created_at: "2025-12-21",
      },
      {
        id: "5",
        title: "Course Outcomes and Program Outcomes",
        description: "Evaluation of defined course outcomes, program outcomes, and their attainment mechanisms.",
        total_marks: 120,
        institute_marks: 120,
        cutoff_info: "Excellent – all benchmarks met.",
        requirements: "Clearly defined outcomes, mapping with curriculum, attainment reports.",
        created_at: "2025-12-21",
      },
      {
        id: "6",
        title: "Facilities and Technical Support",
        description: "Assessment of infrastructure, laboratories, library, computing facilities, and technical support systems.",
        total_marks: 80,
        institute_marks: 80,
        cutoff_info: "All facility standards satisfied.",
        requirements: "Modern labs, digital library, IT infrastructure, technical staff.",
        created_at: "2025-12-21",
      },
      {
        id: "7",
        title: "Vision, Mission and Program Educational Objectives",
        description: "Comprehensive evaluation of institutional vision, mission statements, and defined program objectives.",
        total_marks: 60,
        institute_marks: 60,
        cutoff_info: "Full compliance achieved.",
        requirements: "Clearly defined vision & mission aligned with program objectives.",
        created_at: "2025-12-21",
      },
      {
        id: "8",
        title: "Continuous Improvement",
        description: "Evaluation of quality assurance mechanisms, feedback systems, and continuous improvement practices.",
        total_marks: 50,
        institute_marks: 50,
        cutoff_info: "Excellent – continuous improvement ensured.",
        requirements: "Feedback analysis, corrective actions, quality assurance processes.",
        created_at: "2025-12-21",
      },
      {
        id: "9",
        title: "First Year Academics",
        description: "Assessment of first-year academic support, bridge courses, and student transition programs.",
        total_marks: 50,
        institute_marks: 42.56,
        cutoff_info: "Minimum 35 marks required.",
        requirements: "Bridge courses, mentoring system, academic support programs.",
        created_at: "2025-12-21",
      },
      {
        id: "10",
        title: "Student Support Systems",
        description: "Evaluation of student support services including counseling, mentoring, grievance redressal, and welfare activities.",
        total_marks: 50,
        institute_marks: 50,
        cutoff_info: "Excellent – all support systems in place.",
        requirements: "Counseling services, mentoring programs, grievance handling system.",
        created_at: "2025-12-21",
      },
    ];
    setCriteria(hardcodedCriteria);
    setVisibleCards(new Array(hardcodedCriteria.length).fill(false));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards((prev) => {
              const newVisible = [...prev];
              newVisible[index] = true;
              return newVisible;
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    const cards = document.querySelectorAll('.criteria-card');
    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [criteria]);




  const getAnimationClass = (index: number) => {
    if (!visibleCards[index]) return 'opacity-0 translate-y-20';

    if (index % 3 === 0) return 'animate-slide-in-left';
    if (index % 3 === 1) return 'animate-fade-in';
    return 'animate-slide-in-right';
  };

  const handleApplyClick = (e: React.MouseEvent, criteria: Criteria) => {
    e.stopPropagation(); // Prevent card click
    setSelectedCriteria(criteria);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setSelectedCriteria(null);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Accreditation Criteria
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our comprehensive evaluation across 10 key parameters with a total score of 902/1000
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {criteria.map((item, index) => {
            const Icon = icons[index % icons.length];
            const percentage = ((item.institute_marks / item.total_marks) * 100).toFixed(1);

            return (
              <div
                key={item.id}
                data-index={index}
                className={`criteria-card ${getAnimationClass(index)} transition-all duration-700`}
              >
                <div
                  onClick={() => onCardClick(item)}
                  className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 overflow-hidden group"
                >
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 opacity-10">
                      <Icon size={120} />
                    </div>
                    <Icon className="mb-3 relative z-10" size={40} />
                    <h3 className="text-xl font-bold relative z-10">{item.title}</h3>
                  </div>

                  <div className="p-6">
                    <div className="mb-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Achievement</span>
                        <span className="text-sm font-bold text-blue-600">{percentage}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-1000 delay-300"
                          style={{ width: visibleCards[index] ? `${percentage}%` : '0%' }}
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <p className="text-2xl font-bold text-gray-800">
                          {item.institute_marks}
                        </p>
                        <p className="text-sm text-gray-500">Out of {item.total_marks}</p>
                      </div>
                      <div className={`px-4 py-2 rounded-full text-sm font-medium ${
                        parseFloat(percentage) >= 90 ? 'bg-green-100 text-green-700' :
                        parseFloat(percentage) >= 75 ? 'bg-blue-100 text-blue-700' :
                        parseFloat(percentage) >= 60 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {parseFloat(percentage) >= 90 ? 'Excellent' :
                         parseFloat(percentage) >= 75 ? 'Very Good' :
                         parseFloat(percentage) >= 60 ? 'Good' : 'Improving'}
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>


                    <div className="flex items-center justify-between">
                      <button
                        onClick={(e) => handleApplyClick(e, item)}
                        className="flex items-center text-blue-600 font-medium group-hover:translate-x-2 transition-transform bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg"
                      >
                        <UserPlus className="mr-1" size={20} />
                        Apply Now
                      </button>
                      <button
                        onClick={() => onCardClick(item)}
                        className="flex items-center text-gray-600 hover:text-blue-600 font-medium transition-colors"
                      >
                        Learn More <ChevronRight className="ml-1" size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </div>

      {/* Application Popup */}
      <ApplicationPopup
        isOpen={isPopupOpen}
        onClose={closePopup}
        criteria={selectedCriteria}
      />
    </section>
  );
}
