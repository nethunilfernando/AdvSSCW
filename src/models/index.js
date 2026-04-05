const User = require('./User');
const Profile = require('./Profile');
const Degree = require('./Degree');
const Certification = require('./Certification');
const License = require('./License');
const ShortCourse = require('./ShortCourse');
const EmploymentHistory = require('./EmploymentHistory');
const Bid = require('./Bid');
const APIToken = require('./APIToken');

// Define associations
User.hasOne(Profile, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

Profile.belongsTo(User, {
  foreignKey: 'userId',
});

Profile.hasMany(Degree, {
  foreignKey: 'profileId',
  onDelete: 'CASCADE',
});

Degree.belongsTo(Profile, {
  foreignKey: 'profileId',
});

Profile.hasMany(Certification, {
  foreignKey: 'profileId',
  onDelete: 'CASCADE',
});

Certification.belongsTo(Profile, {
  foreignKey: 'profileId',
});

Profile.hasMany(License, {
  foreignKey: 'profileId',
  onDelete: 'CASCADE',
});

License.belongsTo(Profile, {
  foreignKey: 'profileId',
});

Profile.hasMany(ShortCourse, {
  foreignKey: 'profileId',
  onDelete: 'CASCADE',
});

ShortCourse.belongsTo(Profile, {
  foreignKey: 'profileId',
});

Profile.hasMany(EmploymentHistory, {
  foreignKey: 'profileId',
  onDelete: 'CASCADE',
});

EmploymentHistory.belongsTo(Profile, {
  foreignKey: 'profileId',
});

User.hasMany(Bid, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

Bid.belongsTo(User, {
  foreignKey: 'userId',
});

User.hasMany(APIToken, {
  foreignKey: 'userId',
  onDelete: 'CASCADE',
});

APIToken.belongsTo(User, {
  foreignKey: 'userId',
});

module.exports = {
  User,
  Profile,
  Degree,
  Certification,
  License,
  ShortCourse,
  EmploymentHistory,
  Bid,
  APIToken,
};
