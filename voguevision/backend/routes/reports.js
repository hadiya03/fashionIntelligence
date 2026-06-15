const express        = require('express');
const router         = express.Router();
const Report         = require('../models/Report');
const FashionProduct = require('../models/FashionProduct');
const { protect, authorize } = require('../middleware/auth');

router.use(protect, authorize('retail', 'admin'));

// GET /api/reports
router.get('/', async (req, res) => {
  try {
    const reports = await Report.find({ generatedBy: req.user._id }).sort('-createdAt');
    res.json(reports);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// POST /api/reports/generate
router.post('/generate', async (req, res) => {
  try {
    const { reportType } = req.body;
    const products = await FashionProduct.find();

    // Build summary data
    const catCounts = {};
    const colorCounts = {};
    const matCounts = {};
    const seasonCounts = {};
    products.forEach(p => {
      catCounts[p.category]  = (catCounts[p.category]  || 0) + 1;
      colorCounts[p.color]   = (colorCounts[p.color]   || 0) + 1;
      matCounts[p.material]  = (matCounts[p.material]  || 0) + 1;
      seasonCounts[p.season] = (seasonCounts[p.season] || 0) + 1;
    });

    const report = await Report.create({
      name: `${reportType} Trend Report – ${new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}`,
      generatedBy: req.user._id,
      reportType,
      data: { catCounts, colorCounts, matCounts, seasonCounts, totalProducts: products.length },
    });

    res.status(201).json(report);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// DELETE /api/reports/:id
router.delete('/:id', async (req, res) => {
  try {
    await Report.findOneAndDelete({ _id: req.params.id, generatedBy: req.user._id });
    res.json({ message: 'Report deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
