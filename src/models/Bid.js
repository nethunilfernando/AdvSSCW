const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Bid = sequelize.define(
  'Bid',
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
    bidAmount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    bidDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    bidStatus: {
      type: DataTypes.ENUM('pending', 'won', 'lost'),
      defaultValue: 'pending',
    },
    bidRound: {
      type: DataTypes.INTEGER,
      defaultValue: 1,
    },
  },
  {
    timestamps: true,
    tableName: 'bids',
    indexes: [
      { fields: ['user_id'] },
      { fields: ['bid_date'] },
      { fields: ['user_id', 'bid_date'], unique: true },
      { fields: ['bid_status'] },
    ],
  }
);

module.exports = Bid;
