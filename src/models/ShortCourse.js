const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ShortCourse = sequelize.define(
  'ShortCourse',
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    profileId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'profiles',
        key: 'id',
      },
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    courseUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    completionDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    tableName: 'short_courses',
    indexes: [
      { fields: ['profile_id'] },
    ],
  }
);

module.exports = ShortCourse;
