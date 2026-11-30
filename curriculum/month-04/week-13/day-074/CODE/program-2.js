async function connectMongo(uri) {
  if (!uri) throw new Error('MONGO_URI missing');
  await mongoose.connect(uri);
}
console.log(typeof connectMongo);
