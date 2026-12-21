const NodeCache = require('node-cache');
const studentCache = new NodeCache({ stdTTL: 60, checkperiod: 120 });

const cacheStudents = (req, res, next) => {
  const cachedData = studentCache.get('all_students');
  if (cachedData !== undefined) {
    res.set('X-Cache', 'HIT');
    return res.status(200).json(cachedData);
  }
  res.set('X-Cache', 'MISS');
  const originalJson = res.json.bind(res);
  res.json = (data) => {
    if (res.statusCode === 200) studentCache.set('all_students', data);
    return originalJson(data);
  };
  next();
};

const clearStudentCache = (req, res, next) => {
  studentCache.del('all_students');
  next();
};

module.exports = { cacheStudents, clearStudentCache, studentCache };
