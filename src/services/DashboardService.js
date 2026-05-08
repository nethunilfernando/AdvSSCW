const dbAdapter = require('../utils/dbAdapter');

const demoAlumni = [
  {
    id: 'demo-1',
    name: 'Ayesha Perera',
    email: 'ayesha.perera@example.com',
    programme: 'BSc Computer Science',
    graduationYear: '2022',
    industrySector: 'Technology',
    jobTitle: 'Software Engineer',
    employer: 'CodeLabs',
    location: 'Colombo',
    biography: 'Backend developer working with cloud services and APIs.',
  },
  {
    id: 'demo-2',
    name: 'Ravi Fernando',
    email: 'ravi.fernando@example.com',
    programme: 'BSc Information Systems',
    graduationYear: '2021',
    industrySector: 'Finance',
    jobTitle: 'Business Analyst',
    employer: 'FinTrust Bank',
    location: 'Kandy',
    biography: 'Analyst focused on financial products and reporting.',
  },
  {
    id: 'demo-3',
    name: 'Maya Silva',
    email: 'maya.silva@example.com',
    programme: 'BSc Data Science',
    graduationYear: '2023',
    industrySector: 'Technology',
    jobTitle: 'Data Analyst',
    employer: 'InsightWorks',
    location: 'Galle',
    biography: 'Data analyst using dashboards, SQL, and machine learning.',
  },
  {
    id: 'demo-4',
    name: 'Nuwan Jayasinghe',
    email: 'nuwan.j@example.com',
    programme: 'BSc Cyber Security',
    graduationYear: '2020',
    industrySector: 'Consulting',
    jobTitle: 'Security Consultant',
    employer: 'SecurePath',
    location: 'Colombo',
    biography: 'Security consultant covering cloud risk and compliance.',
  },
  {
    id: 'demo-5',
    name: 'Imani Wijesinghe',
    email: 'imani.w@example.com',
    programme: 'BSc Software Engineering',
    graduationYear: '2022',
    industrySector: 'Education',
    jobTitle: 'Product Trainer',
    employer: 'LearnSphere',
    location: 'Jaffna',
    biography: 'Trainer helping graduates bridge product and engineering skills.',
  },
];

const sectorRules = [
  ['Technology', ['software', 'developer', 'engineer', 'data', 'cloud', 'cyber', 'it', 'tech', 'ai']],
  ['Finance', ['bank', 'finance', 'financial', 'account', 'audit', 'fintech']],
  ['Education', ['university', 'school', 'education', 'lecturer', 'teacher', 'trainer', 'learn']],
  ['Healthcare', ['health', 'medical', 'hospital', 'pharma', 'clinical']],
  ['Consulting', ['consultant', 'consulting', 'advisor', 'strategy']],
  ['Marketing', ['marketing', 'brand', 'content', 'social media', 'campaign']],
];

class DashboardService {
  async getDashboard(filters = {}) {
    const alumni = await this.getAlumni();
    const filteredAlumni = this.filterAlumni(alumni, filters);

    return {
      filters,
      options: this.buildFilterOptions(alumni),
      stats: this.buildStats(filteredAlumni),
      alumni: filteredAlumni,
      charts: this.buildCharts(filteredAlumni),
    };
  }

  async getAlumni() {
    if (dbAdapter.isDemoMode()) {
      return demoAlumni;
    }

    const { User, Profile, Degree, EmploymentHistory } = require('../models');
    const profiles = await Profile.findAll({
      include: [
        {
          model: User,
          attributes: ['id', 'firstName', 'lastName', 'email', 'isEmailVerified'],
        },
        {
          model: Degree,
          attributes: ['title', 'completionDate'],
        },
        {
          model: EmploymentHistory,
          attributes: ['company', 'position', 'startDate', 'endDate', 'isCurrentPosition'],
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    if (profiles.length === 0) {
      return demoAlumni;
    }

    return profiles.map((profile) => this.mapProfile(profile));
  }

  filterAlumni(alumni, filters) {
    return alumni.filter((item) => {
      const matchesProgramme = !filters.programme || item.programme === filters.programme;
      const matchesYear = !filters.graduationYear || item.graduationYear === filters.graduationYear;
      const matchesSector = !filters.industrySector || item.industrySector === filters.industrySector;
      const search = (filters.search || '').trim().toLowerCase();
      const matchesSearch =
        !search ||
        [item.name, item.email, item.programme, item.jobTitle, item.employer, item.location]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(search));

      return matchesProgramme && matchesYear && matchesSector && matchesSearch;
    });
  }

  buildFilterOptions(alumni) {
    return {
      programmes: this.unique(alumni.map((item) => item.programme)),
      graduationYears: this.unique(alumni.map((item) => item.graduationYear)).sort().reverse(),
      industrySectors: this.unique(alumni.map((item) => item.industrySector)),
    };
  }

  buildStats(alumni) {
    return {
      totalAlumni: alumni.length,
      employedAlumni: alumni.filter((item) => item.employer !== 'Not captured').length,
      programmes: this.unique(alumni.map((item) => item.programme)).length,
      sectors: this.unique(alumni.map((item) => item.industrySector)).length,
    };
  }

  buildCharts(alumni) {
    return {
      curriculumSkillsGap: this.countKeywords(alumni),
      employmentBySector: this.topCounts(alumni.map((item) => item.industrySector), 6),
      commonJobTitles: this.topCounts(alumni.map((item) => item.jobTitle), 6),
      topEmployers: this.topCounts(alumni.map((item) => item.employer), 6),
      geographicDistribution: this.topCounts(alumni.map((item) => item.location), 6),
    };
  }

  mapProfile(profile) {
    const plain = profile.toJSON ? profile.toJSON() : profile;
    const user = plain.User || {};
    const degrees = plain.Degrees || [];
    const employment = plain.EmploymentHistories || [];
    const latestDegree = this.latestByDate(degrees, 'completionDate');
    const currentEmployment =
      employment.find((item) => item.isCurrentPosition) || this.latestByDate(employment, 'startDate') || {};
    const graduationYear = latestDegree.completionDate
      ? String(new Date(latestDegree.completionDate).getFullYear())
      : 'Not captured';

    return {
      id: plain.id,
      name: [user.firstName, user.lastName].filter(Boolean).join(' ') || 'Unnamed alumni',
      email: user.email || 'Not captured',
      programme: latestDegree.title || 'Not captured',
      graduationYear,
      industrySector: this.inferIndustrySector(currentEmployment, plain.biography),
      jobTitle: currentEmployment.position || 'Not captured',
      employer: currentEmployment.company || 'Not captured',
      location: this.inferLocation(plain.biography),
      biography: plain.biography || '',
      isEmailVerified: Boolean(user.isEmailVerified),
    };
  }

  latestByDate(items, field) {
    return [...items]
      .filter((item) => item[field])
      .sort((a, b) => new Date(b[field]) - new Date(a[field]))[0];
  }

  inferIndustrySector(employment, biography = '') {
    const haystack = `${employment.company || ''} ${employment.position || ''} ${biography}`.toLowerCase();
    const match = sectorRules.find(([, keywords]) => keywords.some((keyword) => haystack.includes(keyword)));
    return match ? match[0] : 'Other';
  }

  inferLocation(biography = '') {
    const cities = ['Colombo', 'Kandy', 'Galle', 'Jaffna', 'Matara', 'Kurunegala', 'Negombo'];
    const match = cities.find((city) => biography.toLowerCase().includes(city.toLowerCase()));
    return match || 'Not captured';
  }

  countKeywords(alumni) {
    const skills = ['Data', 'Cloud', 'AI', 'Security', 'Project', 'Analytics', 'Communication'];
    return skills
      .map((skill) => ({
        label: skill,
        value: alumni.filter((item) =>
          `${item.jobTitle} ${item.biography} ${item.programme}`.toLowerCase().includes(skill.toLowerCase())
        ).length,
      }))
      .filter((item) => item.value > 0)
      .sort((a, b) => b.value - a.value);
  }

  topCounts(values, limit) {
    const counts = values.reduce((acc, value) => {
      const key = value || 'Not captured';
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(counts)
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value || a.label.localeCompare(b.label))
      .slice(0, limit);
  }

  unique(values) {
    return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
  }
}

module.exports = new DashboardService();
