import { User } from '../models/User.js';
import { isDbConnected } from '../config/db.js';
import { inMemoryStore } from '../config/inMemoryStore.js';

// @desc    Get all users or search by query
// @route   GET /api/users
// @access  Private
export const getUsers = async (req, res, next) => {
  try {
    const { search } = req.query;

    if (!isDbConnected()) {
      const users = inMemoryStore.getUsers(search);
      return res.status(200).json({
        success: true,
        count: users.length,
        users,
      });
    }

    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const users = await User.find(query).select('name email role avatar').sort('name');

    res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    next(error);
  }
};
