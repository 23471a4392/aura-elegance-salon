import React, { useState } from 'react';
import { MASTER_ACADEMY_COURSES, AcademyCourseModule } from '../../data/academyData';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import {
  GraduationCap,
  Award,
  Clock,
  BookOpen,
  CheckCircle2,
  Users,
  Sparkles,
  Plus
} from 'lucide-react';

export const CertificationCourseCatalogView: React.FC = () => {
  const [courses, setCourses] = useState<AcademyCourseModule[]>(MASTER_ACADEMY_COURSES);
  const [selectedCourse, setSelectedCourse] = useState<AcademyCourseModule | null>(null);

  const handleEnroll = (course: AcademyCourseModule) => {
    alert(`Enrolled in "${course.title}"! Course material and mannequin kit reserved.`);
    setSelectedCourse(null);
  };

  return (
    <div className="space-y-6 bg-white rounded-2xl border border-[#E8DFC8] p-6 shadow-xs text-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F3EDE2]">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-xl text-stone-900 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#8C2D4A]" />
              Aura Artistry Academy Continuing Education (CEU) Catalog
            </h3>
            <Badge variant="gold" size="xs">
              Accredited Diplomas
            </Badge>
          </div>
          <p className="text-stone-500 mt-1">
            Standardized technical certifications in French Balayage, CDSCO Diode Laser Safety, and Russian Dry Manicure.
          </p>
        </div>

        <Badge variant="stone" size="xs">
          3 Master Modules Available
        </Badge>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {courses.map((course) => (
          <div
            key={course.id}
            className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFC8] space-y-3 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-xs text-[#8C2D4A]">
                  {course.courseCode}
                </span>
                <Badge variant="gold" size="xs">
                  {course.ceuCredits} CEU Credits
                </Badge>
              </div>

              <strong className="font-serif font-bold text-sm text-stone-900 block leading-snug">
                {course.title}
              </strong>

              <div className="space-y-1 text-[11px] text-stone-600">
                <p>Faculty: <strong>{course.faculty}</strong></p>
                <p>Instructor: <strong>{course.instructedBy}</strong></p>
                <p className="flex items-center gap-1 font-mono text-[10px] text-stone-500">
                  <Clock className="w-3 h-3" /> {course.durationHours} Practical & Theory Hours
                </p>
              </div>

              <div className="pt-2 border-t border-[#E8DFC8]/60 space-y-1">
                <span className="text-[10px] text-stone-400 font-bold uppercase block">
                  Competencies Verified:
                </span>
                <div className="flex flex-wrap gap-1">
                  {course.skillsAcquired.map((skill, idx) => (
                    <span key={idx} className="text-[9px] px-1.5 py-0.5 rounded bg-white border border-[#E8DFC8] text-stone-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8DFC8] space-y-2">
              <span className="text-[10px] text-stone-400 block truncate">
                Accredited: {course.accreditationBody}
              </span>

              <Button
                variant="primary"
                size="xs"
                className="w-full"
                leftIcon={<Plus className="w-3 h-3" />}
                onClick={() => handleEnroll(course)}
              >
                Enroll Specialist
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
