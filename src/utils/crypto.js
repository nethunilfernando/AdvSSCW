const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const crypto = require('crypto');

const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

const comparePassword = async (password, hashedPassword) => {
  return bcrypt.compare(password, hashedPassword);
};

const generateSecureToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

const generateUUID = () => {
  return uuidv4();
};

module.exports = {
  hashPassword,
  comparePassword,
  generateSecureToken,
  generateUUID,
};
