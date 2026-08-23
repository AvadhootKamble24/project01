const mongoose = require('mongoose');
const User = require('../models/UserModel');

const publicUser = (user) => {
	const userObject = user.toObject ? user.toObject() : user;
	delete userObject.password;
	return userObject;
};

const getUsers = async (req, res) => {
	const users = await User.find().select('-password').sort({ createdAt: -1 });
	return res.status(200).json({ success: true, data: users });
};

const getUserById = async (req, res) => {
	if (!mongoose.isValidObjectId(req.params.id)) {
		return res.status(400).json({ success: false, message: 'Invalid user id' });
	}

	const user = await User.findById(req.params.id).select('-password');
	if (!user) {
		return res.status(404).json({ success: false, message: 'User not found' });
	}

	return res.status(200).json({ success: true, data: user });
};

const createUser = async (req, res) => {
	const { name, email, password } = req.body;
	const user = await User.create({ name, email, password });

	return res.status(201).json({ success: true, data: publicUser(user) });
};

const updateUser = async (req, res) => {
	if (!mongoose.isValidObjectId(req.params.id)) {
		return res.status(400).json({ success: false, message: 'Invalid user id' });
	}

	const { name, email, password } = req.body;
	const user = await User.findByIdAndUpdate(
		req.params.id,
		{ name, email, password },
		{ new: true, runValidators: true }
	).select('-password');

	if (!user) {
		return res.status(404).json({ success: false, message: 'User not found' });
	}

	return res.status(200).json({ success: true, data: user });
};

const deleteUser = async (req, res) => {
	if (!mongoose.isValidObjectId(req.params.id)) {
		return res.status(400).json({ success: false, message: 'Invalid user id' });
	}

	const user = await User.findByIdAndDelete(req.params.id);
	if (!user) {
		return res.status(404).json({ success: false, message: 'User not found' });
	}

	return res.status(200).json({ success: true, message: 'User deleted' });
};

module.exports = {
	getUsers,
	getUserById,
	createUser,
	updateUser,
	deleteUser
};
