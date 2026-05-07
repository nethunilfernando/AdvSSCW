const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Certification = sequelize.define(
  'Certification',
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
    tableName: 'certifications',
    indexes: [
      { fields: ['profile_id'] },
    ],
  }
);

module.exports = Certification;
