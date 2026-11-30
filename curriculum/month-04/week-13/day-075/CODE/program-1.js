// const updated = await Course.findByIdAndUpdate(
//   req.params.id,
//   { $set: { title: req.body.title } },
//   { new: true, runValidators: true }
// );
// if (!updated) throw new ApiError(404, 'Course not found');
console.log('Update options: { new: true, runValidators: true }');
