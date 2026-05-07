const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Profile = sequelize.define(
  'Profile',
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    biography: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    linkedinUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    profileImageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    profileImageKey: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    totalBidsWon: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    bidsWonThisMonth: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    hasSpecialEventParticipation: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    timestamps: true,
    tableName: 'profiles',
    indexes: [
      { fields: ['user_id'], unique: true },
    ],
  }
);

module.exports = Profile;
