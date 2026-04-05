const { Profile, Degree, Certification, License, ShortCourse, EmploymentHistory, User } = require('../models');
const { NotFoundError, ValidationError } = require('../utils/errors');
const { validateLinkedInURL, validateURL } = require('../utils/validation');

class ProfileService {
  async createProfile(userId, profileData) {
    let profile = await Profile.findOne({ where: { userId } });

    if (profile) {
      throw new Error('Profile already exists');
    }

    if (profileData.linkedinUrl && !validateLinkedInURL(profileData.linkedinUrl)) {
      throw new ValidationError('Invalid LinkedIn URL');
    }

    profile = await Profile.create({
      userId,
      biography: profileData.biography,
      linkedinUrl: profileData.linkedinUrl,
    });

    return profile;
  }

  async getProfile(userId) {
    const profile = await Profile.findOne({
      where: { userId },
      include: [
        { model: Degree, as: 'Degrees' },
        { model: Certification, as: 'Certifications' },
        { model: License, as: 'Licenses' },
        { model: ShortCourse, as: 'ShortCourses' },
        { model: EmploymentHistory, as: 'EmploymentHistories' },
      ],
    });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    return profile;
  }

  async updateProfile(userId, profileData) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    if (profileData.linkedinUrl && !validateLinkedInURL(profileData.linkedinUrl)) {
      throw new ValidationError('Invalid LinkedIn URL');
    }

    await profile.update(profileData);
    return profile;
  }

  async uploadProfileImage(userId, filename) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    const imageUrl = `/uploads/${filename}`;
    await profile.update({
      profileImageUrl: imageUrl,
      profileImageKey: filename,
    });

    return profile;
  }

  // Degree methods
  async addDegree(userId, degreeData) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    if (!validateURL(degreeData.universityUrl)) {
      throw new ValidationError('Invalid university URL');
    }

    const degree = await Degree.create({
      profileId: profile.id,
      ...degreeData,
    });

    return degree;
  }

  async getDegrees(userId) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    return Degree.findAll({ where: { profileId: profile.id } });
  }

  async updateDegree(degreeId, degreeData) {
    const degree = await Degree.findByPk(degreeId);

    if (!degree) {
      throw new NotFoundError('Degree not found');
    }

    if (degreeData.universityUrl && !validateURL(degreeData.universityUrl)) {
      throw new ValidationError('Invalid university URL');
    }

    await degree.update(degreeData);
    return degree;
  }

  async deleteDegree(degreeId) {
    const degree = await Degree.findByPk(degreeId);

    if (!degree) {
      throw new NotFoundError('Degree not found');
    }

    await degree.destroy();
  }

  // Certification methods
  async addCertification(userId, certData) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    if (!validateURL(certData.courseUrl)) {
      throw new ValidationError('Invalid course URL');
    }

    const certification = await Certification.create({
      profileId: profile.id,
      ...certData,
    });

    return certification;
  }

  async getCertifications(userId) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    return Certification.findAll({ where: { profileId: profile.id } });
  }

  async updateCertification(certId, certData) {
    const cert = await Certification.findByPk(certId);

    if (!cert) {
      throw new NotFoundError('Certification not found');
    }

    if (certData.courseUrl && !validateURL(certData.courseUrl)) {
      throw new ValidationError('Invalid course URL');
    }

    await cert.update(certData);
    return cert;
  }

  async deleteCertification(certId) {
    const cert = await Certification.findByPk(certId);

    if (!cert) {
      throw new NotFoundError('Certification not found');
    }

    await cert.destroy();
  }

  // License methods
  async addLicense(userId, licenseData) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    if (!validateURL(licenseData.issuerUrl)) {
      throw new ValidationError('Invalid issuer URL');
    }

    const license = await License.create({
      profileId: profile.id,
      ...licenseData,
    });

    return license;
  }

  async getLicenses(userId) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    return License.findAll({ where: { profileId: profile.id } });
  }

  async updateLicense(licenseId, licenseData) {
    const license = await License.findByPk(licenseId);

    if (!license) {
      throw new NotFoundError('License not found');
    }

    if (licenseData.issuerUrl && !validateURL(licenseData.issuerUrl)) {
      throw new ValidationError('Invalid issuer URL');
    }

    await license.update(licenseData);
    return license;
  }

  async deleteLicense(licenseId) {
    const license = await License.findByPk(licenseId);

    if (!license) {
      throw new NotFoundError('License not found');
    }

    await license.destroy();
  }

  // Short course methods
  async addShortCourse(userId, courseData) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    if (!validateURL(courseData.courseUrl)) {
      throw new ValidationError('Invalid course URL');
    }

    const course = await ShortCourse.create({
      profileId: profile.id,
      ...courseData,
    });

    return course;
  }

  async getShortCourses(userId) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    return ShortCourse.findAll({ where: { profileId: profile.id } });
  }

  async updateShortCourse(courseId, courseData) {
    const course = await ShortCourse.findByPk(courseId);

    if (!course) {
      throw new NotFoundError('Course not found');
    }

    if (courseData.courseUrl && !validateURL(courseData.courseUrl)) {
      throw new ValidationError('Invalid course URL');
    }

    await course.update(courseData);
    return course;
  }

  async deleteShortCourse(courseId) {
    const course = await ShortCourse.findByPk(courseId);

    if (!course) {
      throw new NotFoundError('Course not found');
    }

    await course.destroy();
  }

  // Employment history methods
  async addEmploymentHistory(userId, empData) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    const employment = await EmploymentHistory.create({
      profileId: profile.id,
      ...empData,
    });

    return employment;
  }

  async getEmploymentHistory(userId) {
    const profile = await Profile.findOne({ where: { userId } });

    if (!profile) {
      throw new NotFoundError('Profile not found');
    }

    return EmploymentHistory.findAll({ where: { profileId: profile.id } });
  }

  async updateEmploymentHistory(empId, empData) {
    const employment = await EmploymentHistory.findByPk(empId);

    if (!employment) {
      throw new NotFoundError('Employment record not found');
    }

    await employment.update(empData);
    return employment;
  }

  async deleteEmploymentHistory(empId) {
    const employment = await EmploymentHistory.findByPk(empId);

    if (!employment) {
      throw new NotFoundError('Employment record not found');
    }

    await employment.destroy();
  }
}

module.exports = new ProfileService();
