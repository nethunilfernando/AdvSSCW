const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Degree = sequelize.define(
  'Degree',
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
    universityUrl: {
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
    tableName: 'degrees',
    indexes: [
      { fields: ['profile_id'] },
    ],
  }
);

module.exports = Degree;
