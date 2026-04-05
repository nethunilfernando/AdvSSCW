const express = require('express');
const ProfileController = require('../controllers/ProfileController');
const { authenticate } = require('../middleware/auth');
const { profileValidation, validationErrorHandler } = require('../utils/validation');
const uploadMiddleware = require('../middleware/fileUpload');

const router = express.Router();

// Profile CRUD
router.post(
  '/',
  authenticate,
  (req, res, next) => ProfileController.createProfile(req, res, next)
);

router.get('/:userId', (req, res, next) =>
  ProfileController.getProfile(req, res, next)
);

router.put(
  '/',
  authenticate,
  (req, res, next) => ProfileController.updateProfile(req, res, next)
);

router.post(
  '/upload-image',
  authenticate,
  uploadMiddleware.single('profileImage'),
  (req, res, next) => ProfileController.uploadProfileImage(req, res, next)
);

// Degrees
router.post(
  '/degrees',
  authenticate,
  profileValidation.createDegree,
  validationErrorHandler,
  (req, res, next) => ProfileController.addDegree(req, res, next)
);

router.get('/:userId/degrees', (req, res, next) =>
  ProfileController.getDegrees(req, res, next)
);

router.put(
  '/degrees/:degreeId',
  authenticate,
  (req, res, next) => ProfileController.updateDegree(req, res, next)
);

router.delete(
  '/degrees/:degreeId',
  authenticate,
  (req, res, next) => ProfileController.deleteDegree(req, res, next)
);

// Certifications
router.post(
  '/certifications',
  authenticate,
  profileValidation.createCertification,
  validationErrorHandler,
  (req, res, next) => ProfileController.addCertification(req, res, next)
);

router.get('/:userId/certifications', (req, res, next) =>
  ProfileController.getCertifications(req, res, next)
);

router.put(
  '/certifications/:certId',
  authenticate,
  (req, res, next) => ProfileController.updateCertification(req, res, next)
);

router.delete(
  '/certifications/:certId',
  authenticate,
  (req, res, next) => ProfileController.deleteCertification(req, res, next)
);

// Licenses
router.post(
  '/licenses',
  authenticate,
  profileValidation.createLicense,
  validationErrorHandler,
  (req, res, next) => ProfileController.addLicense(req, res, next)
);

router.get('/:userId/licenses', (req, res, next) =>
  ProfileController.getLicenses(req, res, next)
);

router.put(
  '/licenses/:licenseId',
  authenticate,
  (req, res, next) => ProfileController.updateLicense(req, res, next)
);

router.delete(
  '/licenses/:licenseId',
  authenticate,
  (req, res, next) => ProfileController.deleteLicense(req, res, next)
);

// Short courses
router.post(
  '/short-courses',
  authenticate,
  profileValidation.createShortCourse,
  validationErrorHandler,
  (req, res, next) => ProfileController.addShortCourse(req, res, next)
);

router.get('/:userId/short-courses', (req, res, next) =>
  ProfileController.getShortCourses(req, res, next)
);

router.put(
  '/short-courses/:courseId',
  authenticate,
  (req, res, next) => ProfileController.updateShortCourse(req, res, next)
);

router.delete(
  '/short-courses/:courseId',
  authenticate,
  (req, res, next) => ProfileController.deleteShortCourse(req, res, next)
);

// Employment history
router.post(
  '/employment',
  authenticate,
  profileValidation.updateEmploymentHistory,
  validationErrorHandler,
  (req, res, next) => ProfileController.addEmploymentHistory(req, res, next)
);

router.get('/:userId/employment', (req, res, next) =>
  ProfileController.getEmploymentHistory(req, res, next)
);

router.put(
  '/employment/:empId',
  authenticate,
  (req, res, next) => ProfileController.updateEmploymentHistory(req, res, next)
);

router.delete(
  '/employment/:empId',
  authenticate,
  (req, res, next) => ProfileController.deleteEmploymentHistory(req, res, next)
);

module.exports = router;
