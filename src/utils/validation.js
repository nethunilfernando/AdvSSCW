const { body, validationResult } = require('express-validator');

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validateUniversityEmail = (email) => {
  const domains = (process.env.ALLOWED_UNIVERSITY_DOMAINS || process.env.UNIVERSITY_DOMAINS)?.split(',') || [];
  if (domains.length === 0) return true; // Allow all if no domains specified
  return domains.some(domain => email.toLowerCase().endsWith(domain.toLowerCase().trim()));
};

const validatePassword = (password) => {
  return password.length >= 8 && 
         /[A-Z]/.test(password) && 
         /[0-9]/.test(password) && 
         /[!@#$%^&*]/.test(password);
};

const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const validateLinkedInURL = (url) => {
  return url.toLowerCase().includes('linkedin.com') && validateURL(url);
};

const validateUniversityURL = (url) => {
  return validateURL(url);
};

const validationErrorHandler = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.path || err.param,
        message: err.msg,
      })),
    });
  }
  next();
};

const authValidation = {
  register: [
    body('email')
      .trim()
      .toLowerCase()
      .isEmail()
      .withMessage('Invalid email format'),
    body('password')
      .custom(password => {
        if (!validatePassword(password)) {
          throw new Error(
            'Password must be at least 8 characters, contain uppercase, number, and special character'
          );
        }
        return true;
      }),
    body('firstName').trim().isLength({ min: 2 }).withMessage('First name must be at least 2 characters'),
    body('lastName').trim().isLength({ min: 2 }).withMessage('Last name must be at least 2 characters'),
  ],
  login: [
    body('email').trim().toLowerCase().isEmail().withMessage('Invalid email format'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
};

const profileValidation = {
  createDegree: [
    body('title').trim().notEmpty().withMessage('Degree title is required'),
    body('universityUrl').custom(validateUniversityURL).withMessage('Invalid university URL'),
    body('completionDate').isISO8601().withMessage('Invalid completion date format'),
  ],
  createCertification: [
    body('title').trim().notEmpty().withMessage('Certification title is required'),
    body('courseUrl').custom(validateURL).withMessage('Invalid course URL'),
    body('completionDate').isISO8601().withMessage('Invalid completion date format'),
  ],
  createLicense: [
    body('title').trim().notEmpty().withMessage('License title is required'),
    body('issuerUrl').custom(validateURL).withMessage('Invalid issuer URL'),
    body('completionDate').isISO8601().withMessage('Invalid completion date format'),
  ],
  createShortCourse: [
    body('title').trim().notEmpty().withMessage('Course title is required'),
    body('courseUrl').custom(validateURL).withMessage('Invalid course URL'),
    body('completionDate').isISO8601().withMessage('Invalid completion date format'),
  ],
  updateEmploymentHistory: [
    body('company').trim().notEmpty().withMessage('Company name is required'),
    body('position').trim().notEmpty().withMessage('Position is required'),
    body('startDate').isISO8601().withMessage('Invalid start date format'),
    body('endDate').optional().isISO8601().withMessage('Invalid end date format'),
  ],
};

module.exports = {
  validateEmail,
  validateUniversityEmail,
  validatePassword,
  validateURL,
  validateLinkedInURL,
  validateUniversityURL,
  validationErrorHandler,
  authValidation,
  profileValidation,
};
