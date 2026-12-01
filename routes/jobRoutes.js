const express = require('express');
const router = express.Router();
const { createJob, findAllJobs, findByStatus, archiveJob, updateJob, updateStatus, multipleUpdate, findOneJob } = require('../controllers/jobs.controller');

router.post('/newjob', createJob);

router.get('/alljobs', findAllJobs);

router.get('/onejob', findOneJob)

router.get('/find-by-status', findByStatus);

router.put('/update-job', updateJob);

router.put('/archive-job', archiveJob);

router.put('/update-multiple', multipleUpdate);

module.exports = router;