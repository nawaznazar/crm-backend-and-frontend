import Customer from "../models/Customer.js";

export const createCustomer = async (req, res) => {
  const doc = await Customer.create({ ...req.body, owner: req.user._id });
  res.status(201).json(doc);
};
export const getCustomers = async (req, res) => {
  const list = await Customer.find({ owner: req.user._id }).sort("-createdAt");
  res.json(list);
};
export const getCustomer = async (req, res) => {
  const doc = await Customer.findOne({ _id: req.params.id, owner: req.user._id });
  if (!doc) return res.status(404).json({ message: "Not found" });
  res.json(doc);
};
export const updateCustomer = async (req, res) => {
  const doc = await Customer.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    req.body,
    { new: true }
  );
  if (!doc) return res.status(404).json({ message: "Not found" });
  res.json(doc);
};
export const deleteCustomer = async (req, res) => {
  const doc = await Customer.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!doc) return res.status(404).json({ message: "Not found" });
  res.json({ success: true });
};
