const express = require('express');
const courseService = require('./services/courseService');

const app = express();
app.use(express.json());

// GET semua course
app.get('/course', async (req, res) => {
  try {
    const courses = await courseService.getAllCourses();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil data', error: err.message });
  }
});

// GET satu course by id
app.get('/course/:id', async (req, res) => {
  try {
    const course = await courseService.getCourseById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course tidak ditemukan' });
    }
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengambil data', error: err.message });
  }
});

// POST tambah course baru
app.post('/course', async (req, res) => {
  try {
    const newCourse = await courseService.addCourse(req.body);
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(500).json({ message: 'Gagal menambah data', error: err.message });
  }
});

// PATCH ubah course by id
app.patch('/course/:id', async (req, res) => {
  try {
    const updated = await courseService.updateCourse(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Gagal mengubah data', error: err.message });
  }
});

// DELETE hapus course by id
app.delete('/course/:id', async (req, res) => {
  try {
    const result = await courseService.deleteCourse(req.params.id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: 'Gagal menghapus data', error: err.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));