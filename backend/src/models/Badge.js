import mongoose from 'mongoose';

/**
 * Badge Schema
 * Defines different badges users can earn
 */

const badgeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      required: true,
    },
    icon: String,
    criteria: {
      type: String,
      required: true,
      // Describes how to earn the badge (e.g., "log 100 expenses", "save $1000 in a month")
    },
    rarity: {
      type: String,
      enum: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'],
      default: 'Common',
    },
  },
  { timestamps: true }
);

const Badge = mongoose.model('Badge', badgeSchema);

export default Badge;
