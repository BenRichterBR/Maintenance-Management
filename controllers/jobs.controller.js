//import model
const Job = require('../models/jobs.model');

//endpoint logic to add a job
exports.createJob = async (req, res) => {
    try {
        const { title, description, location, priority } = req.body;

        const savedJob = await Job.create({ title, description, location, priority });

        res.status(201).json({ success: true, data: savedJob });

    } catch (error) {
        console.error(error);
        res.status(500).send({ message: 'Some error occurred while saving the job.' });
    }
};

//endpoint logic to find a specific job (to populate the edit form with)
exports.findOneJob = async (req, res) => {
    try {
        const findID = req.query.id;

        console.log(findID);

        const requestedJob = await Job.find({ _id: findID });

        console.log(requestedJob);

        if (!requestedJob) {
            return res.status(404).json({ message: 'Something went wrong.' });
        } else {
            res.status(200).json({ success: true, data: requestedJob, message: 'Populating form with requested job.' });
        }
    } catch (err) {
        console.error('An error occurred.' + err);
        res.status(500).json('An error occurred while finding the job.');
    }
};

//endpoint logic to find all jobs, excluding archived jobs
exports.findAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ isArchived: 'false' });

        res.status(200).json({ success: true, data: jobs, message: "Displaying all jobs." });
    } catch (err) {
        console.error('An error occurred.' + err);
        res.status(500).render('index', { error: 'Error fetching data.', jobs: []});
    }

};

//endpoint logic to find only jobs with a specific status
exports.findByStatus = async (req, res) => {
    try {
        const requestedStatus = req.query.status;

        const jobsWithStatus = await Job.find({ status: requestedStatus, isArchived: false });

        if (!jobsWithStatus) {
            return res.status(404).json({ message: 'No jobs with this status' });
        } else {
            res.status(200).json({ success: true, data: jobsWithStatus, message: "Displaying jobs with selected status."});
        }
        
    } catch (error) {
        res.status(500).json({ message: 'error retrieving jobs', error: error.message });
    }
};

//endpoint logic to change a job's archive status to archived
exports.archiveJob = async (req, res) => {
    try {
        const queryID = req.query.id;

        const archivedJob = await Job.findOneAndUpdate({ _id: queryID }, { $set: { isArchived: true}}, {  returnDocument: 'after'  });

        if (archivedJob) {
            res.send("Job successfully archived!");
        } else {
            res.status(404).send("Job not found.");
        }
    } catch (error) {
        console.error("Something went wrong while archiving the job.", error);
        res.status(500).send("An error occurred while archiving.");
    }
};

//endpoint logic to update a job with the edit form
exports.updateJob = async (req, res) => {
    try {
        const queryID = req.query.id;

        const { title, description, location } = req.body;

        const updatedJob = await Job.findOneAndUpdate(
            { _id: queryID }, 
            { $set: { title: title, description: description, location: location} },
            { returnDocument: 'after' }
        );
   

        if (updatedJob) {
            res.send("Job sucecssfully udpated.");
        } else {
            res.status(404).send("Job not updated.");
        }
    } catch (error) {
        console.error("Something went wrong while updating the job.", error);
        res.status(500).send("An error occurred while updating.");
    }
};

//endpoint logic to bulk update jobs' status
exports.multipleUpdate = async (req, res) => {
    try {
        const { ids, newStatus } = req.body;

        if (ids.length === 0) {
            return res.status(400).json({ success: false, message: "Please select at least one job to update." });
        }

        const newStatusJobs = await Job.updateMany({ _id: { $in: ids }}, { $set: { status: newStatus }});

        if (newStatusJobs) {
            res.status(200).json({ success: true });
        } else {
            res.status(404).send("No job was updated.");
        }

    } catch (error) {
        console.error("Something went wrong while updating the jobs.", error);
        res.status(500).send("An error occured while updating the jobs.");
    }
}