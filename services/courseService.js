const pool = require('../config/database');

// SELECT semua data
async function getAllCourses() {
  const [rows] = await pool.query('SELECT * FROM courses');
  return rows;
}

// SELECT satu data by id
async function getCourseById(id) {
  const [rows] = await pool.query('SELECT * FROM courses WHERE id = ?', [id]);
  return rows[0];
}

// INSERT data baru
async function addCourse(data) {
  const { title, description, price, image } = data;
  const [result] = await pool.query(
    'INSERT INTO courses (title, description, price, image) VALUES (?, ?, ?, ?)',
    [title, description, price, image]
  );
  return { id: result.insertId, ...data };
}

// UPDATE data by id
async function updateCourse(id, data) {
  const { title, description, price, image } = data;
  await pool.query(
    'UPDATE courses SET title = ?, description = ?, price = ?, image = ? WHERE id = ?',
    [title, description, price, image, id]
  );
  return getCourseById(id);
}

// DELETE data by id
async function deleteCourse(id) {
  await pool.query('DELETE FROM courses WHERE id = ?', [id]);
  return { message: `Course dengan id ${id} berhasil dihapus` };
}

module.exports = {
  getAllCourses,
  getCourseById,
  addCourse,
  updateCourse,
  deleteCourse
};