const pipeline = [
  { $match: { status: 'paid' } },
  { $group: { _id: '$course', revenue: { $sum: '$amount' }, count: { $sum: 1 } } },
  { $sort: { revenue: -1 } },
];
console.log('Stages:', pipeline.length);
