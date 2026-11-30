// export const createItem = asyncHandler(async (req, res) => {
//   const item = await Item.create({ ...req.body, owner: req.user._id });
//   res.status(201).json({ success: true, data: item });
// });
console.log('Always bind owner from req.user, never req.body');
