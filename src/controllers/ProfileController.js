const ProfileService = require('../services/ProfileService');

class ProfileController {
  async createProfile(req, res, next) {
    try {
      const userId = req.user.id;
      const profileData = req.body;

      const profile = await ProfileService.createProfile(userId, profileData);

      res.status(201).json({
        success: true,
        message: 'Profile created successfully',
        data: profile,
      });
    } catch (error) {
      next(error);
    }
  }

  async getProfile(req, res, next) {
    try {
      const { userId } = req.params;

      const profile = await ProfileService.getProfile(userId);

      res.status(200).json({
        success: true,
        data: profile,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateProfile(req, res, next) {
    try {
      const userId = req.user.id;
      const profileData = req.body;

      const profile = await ProfileService.updateProfile(userId, profileData);

      res.status(200).json({
        success: true,
        message: 'Profile updated successfully',
        data: profile,
      });
    } catch (error) {
      next(error);
    }
  }

  async uploadProfileImage(req, res, next) {
    try {
      const userId = req.user.id;

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: 'No file uploaded',
        });
      }

      const profile = await ProfileService.uploadProfileImage(userId, req.file.filename);

      res.status(200).json({
        success: true,
        message: 'Profile image uploaded successfully',
        data: profile,
      });
    } catch (error) {
      next(error);
    }
  }

  // Degree endpoints
  async addDegree(req, res, next) {
    try {
      const userId = req.user.id;
      const degreeData = req.body;

      const degree = await ProfileService.addDegree(userId, degreeData);

      res.status(201).json({
        success: true,
        message: 'Degree added successfully',
        data: degree,
      });
    } catch (error) {
      next(error);
    }
  }

  async getDegrees(req, res, next) {
    try {
      const { userId } = req.params;

      const degrees = await ProfileService.getDegrees(userId);

      res.status(200).json({
        success: true,
        data: degrees,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateDegree(req, res, next) {
    try {
      const { degreeId } = req.params;
      const degreeData = req.body;

      const degree = await ProfileService.updateDegree(degreeId, degreeData);

      res.status(200).json({
        success: true,
        message: 'Degree updated successfully',
        data: degree,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteDegree(req, res, next) {
    try {
      const { degreeId } = req.params;

      await ProfileService.deleteDegree(degreeId);

      res.status(200).json({
        success: true,
        message: 'Degree deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  // Certification endpoints
  async addCertification(req, res, next) {
    try {
      const userId = req.user.id;
      const certData = req.body;

      const certification = await ProfileService.addCertification(userId, certData);

      res.status(201).json({
        success: true,
        message: 'Certification added successfully',
        data: certification,
      });
    } catch (error) {
      next(error);
    }
  }

  async getCertifications(req, res, next) {
    try {
      const { userId } = req.params;

      const certifications = await ProfileService.getCertifications(userId);

      res.status(200).json({
        success: true,
        data: certifications,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateCertification(req, res, next) {
    try {
      const { certId } = req.params;
      const certData = req.body;

      const certification = await ProfileService.updateCertification(certId, certData);

      res.status(200).json({
        success: true,
        message: 'Certification updated successfully',
        data: certification,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteCertification(req, res, next) {
    try {
      const { certId } = req.params;

      await ProfileService.deleteCertification(certId);

      res.status(200).json({
        success: true,
        message: 'Certification deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  // License endpoints
  async addLicense(req, res, next) {
    try {
      const userId = req.user.id;
      const licenseData = req.body;

      const license = await ProfileService.addLicense(userId, licenseData);

      res.status(201).json({
        success: true,
        message: 'License added successfully',
        data: license,
      });
    } catch (error) {
      next(error);
    }
  }

  async getLicenses(req, res, next) {
    try {
      const { userId } = req.params;

      const licenses = await ProfileService.getLicenses(userId);

      res.status(200).json({
        success: true,
        data: licenses,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateLicense(req, res, next) {
    try {
      const { licenseId } = req.params;
      const licenseData = req.body;

      const license = await ProfileService.updateLicense(licenseId, licenseData);

      res.status(200).json({
        success: true,
        message: 'License updated successfully',
        data: license,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteLicense(req, res, next) {
    try {
      const { licenseId } = req.params;

      await ProfileService.deleteLicense(licenseId);

      res.status(200).json({
        success: true,
        message: 'License deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  // Short course endpoints
  async addShortCourse(req, res, next) {
    try {
      const userId = req.user.id;
      const courseData = req.body;

      const course = await ProfileService.addShortCourse(userId, courseData);

      res.status(201).json({
        success: true,
        message: 'Short course added successfully',
        data: course,
      });
    } catch (error) {
      next(error);
    }
  }

  async getShortCourses(req, res, next) {
    try {
      const { userId } = req.params;

      const courses = await ProfileService.getShortCourses(userId);

      res.status(200).json({
        success: true,
        data: courses,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateShortCourse(req, res, next) {
    try {
      const { courseId } = req.params;
      const courseData = req.body;

      const course = await ProfileService.updateShortCourse(courseId, courseData);

      res.status(200).json({
        success: true,
        message: 'Short course updated successfully',
        data: course,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteShortCourse(req, res, next) {
    try {
      const { courseId } = req.params;

      await ProfileService.deleteShortCourse(courseId);

      res.status(200).json({
        success: true,
        message: 'Short course deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  // Employment history endpoints
  async addEmploymentHistory(req, res, next) {
    try {
      const userId = req.user.id;
      const empData = req.body;

      const employment = await ProfileService.addEmploymentHistory(userId, empData);

      res.status(201).json({
        success: true,
        message: 'Employment history added successfully',
        data: employment,
      });
    } catch (error) {
      next(error);
    }
  }

  async getEmploymentHistory(req, res, next) {
    try {
      const { userId } = req.params;

      const employment = await ProfileService.getEmploymentHistory(userId);

      res.status(200).json({
        success: true,
        data: employment,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateEmploymentHistory(req, res, next) {
    try {
      const { empId } = req.params;
      const empData = req.body;

      const employment = await ProfileService.updateEmploymentHistory(empId, empData);

      res.status(200).json({
        success: true,
        message: 'Employment history updated successfully',
        data: employment,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteEmploymentHistory(req, res, next) {
    try {
      const { empId } = req.params;

      await ProfileService.deleteEmploymentHistory(empId);

      res.status(200).json({
        success: true,
        message: 'Employment history deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ProfileController();
