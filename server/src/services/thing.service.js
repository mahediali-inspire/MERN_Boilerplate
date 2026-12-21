// Business rules for Thing. Controllers stay thin; anything beyond one query belongs here.
import Thing from "../models/Thing.js";

export const listThings = ({ onlyPublished = false } = {}) =>
  Thing.find({ isDeleted: false, ...(onlyPublished && { isPublished: true }) })
    .sort({ createdAt: -1 })
    .lean();

export const createThing = (data) => Thing.create(data);

export const updateThing = (id, data) =>
  Thing.findOneAndUpdate({ _id: id, isDeleted: false }, data, { new: true, runValidators: true });

export const deleteThing = (id) =>
  Thing.findOneAndUpdate({ _id: id, isDeleted: false }, { isDeleted: true }, { new: true });
