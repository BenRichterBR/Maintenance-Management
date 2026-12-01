const API_BASE = "http://localhost:8000/jobs/";

//this acts as a stand-in for a state
const selectCheckID = new Array();

//async functionto display all jobs. calls the job displayer function to make jobs visible in the DOM
async function displayJobsFN() {
    const response = await fetch(`${API_BASE}alljobs`);

    const result = await response.json();

    displayReqJobsFN(result);
};

//async function to only display jobs with the selected status. also calls the job displayer function to make jobs visible in the DOM
async function displaySelectStatusFN() {
    const selectStatus = event.target.innerHTML.replace(" ", "-").toLowerCase();

    const response = await fetch(`${API_BASE}find-by-status/?status=${selectStatus}`, { method: "GET" });

    const result = await response.json();

    displayReqJobsFN(result);
};

//async function to edit the selected job by specifically fetching that job's information to display as the preset in the edit form;
//also makes the edit form visible in the first place
async function editJobFN() {
    let whatClicked = event.target.id.split('-', 1).toString();

    const response = await fetch(`${API_BASE}onejob/?id=${whatClicked}`);

    const result = await response.json();

    document.getElementById("edit-form").style.display = "block";

    document.getElementById("edit-form-title").innerHTML += ` ${result.data[0].title}`;

    document.getElementById("title").value = result.data[0].title;
    document.getElementById("description").value = result.data[0].description;
    document.getElementById("location").value = result.data[0].location;
    //keeping the ID here but hidden from the user isn't a particularly elegant solution...
    document.getElementById("secretJobID").innerHTML = whatClicked;
};

//called when the job edit form is sent, to determine what form data gets sent how. also calls displayJobsFN to essentially reload the DOM
async function submitJobEditFN(e) {
    e.preventDefault();

    const formData = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        location: document.getElementById("location").value,
    }

    const queryID = document.getElementById("secretJobID").innerHTML;

    await fetch(`${API_BASE}update-job?id=${queryID}`,{ 
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
    });

    document.getElementById("edit-form").style.display = "none";

    displayJobsFN();
};

//sets job archive status to true for the selected job, and removes it from the DOM as the DOM only shows active jobs
async function archiveJobFN() {
    let whatClicked = event.target.id.split('-', 1).toString();

    await fetch(`${API_BASE}archive-job/?id=${whatClicked}`, { method: "PUT" });

    document.getElementById(whatClicked).remove();
};

//updates the status of a 'batch' of jobs. then calls displayJobsFN to reload the DOM
async function batchUpdate() {
    let whatStatus = event.target.innerHTML.replace(" ", "-").toLowerCase();

    await fetch(`${API_BASE}update-multiple`, {
        method: "PUT",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({
            ids: selectCheckID,
            newStatus: whatStatus,
        })
    })
    
    displayJobsFN();
};

//determines which checkbox has been checked and stores the information in a global variable (as a stand-in for state)
const checkboxClickedFN = () => {
    let whatClicked = event.target.id.split('-', 1).toString();

    console.log(whatClicked);

    if (selectCheckID.includes(whatClicked)) {
        return;
    } else {
        selectCheckID.push(whatClicked);
    }

    return selectCheckID;
};

//removes the currently displayed jobs in the DOM to avoid doubling, then displays the requested jobs
//each jobnode is comprised of a list tag with the job's whole id, then the checkbox with its own id, then the text, then the edit and archive buttons which also have their own ids
//each button and the checkbox receive event listeners for their individual events
const displayReqJobsFN = (result) => {
    const oldElements = document.querySelectorAll("ol > li");
    for (let i = 0; i < oldElements.length; i++) {
        oldElements[i].remove();
    }

    const jobArray = result.data;

    for (let i = 0; i < jobArray.length; i++) {
        let jobTitle = jobArray[i].title;
        let jobDescription = jobArray[i].description;
        let jobLocation = jobArray[i].location;
        let jobPriority = jobArray[i].priority;
        let jobStatus = jobArray[i].status;

        let jobID = jobArray[i]._id;
        let editID = jobArray[i]._id + "-edit";
        let archiveID = jobArray[i]._id + "-archive";
        let checkID = jobArray[i]._id + "-check";
        
        let checkbox = document.createElement("input");
        
        let jobNode = document.createElement("li");
        let jobText = document.createTextNode(`Title: ${jobTitle} / Description: ${jobDescription} / Location: ${jobLocation} / Priority: ${jobPriority} / Status: ${jobStatus}`);
        let editNode = document.createElement("button");
        let editText = document.createTextNode("Edit");
        let archiveNode = document.createElement("button");
        let archiveText = document.createTextNode("Archive");

        archiveNode.appendChild(archiveText);
        editNode.appendChild(editText);
        jobNode.appendChild(checkbox);
        jobNode.appendChild(jobText);
        document.getElementById("job-list").appendChild(jobNode).appendChild(editNode);
        jobNode.appendChild(archiveNode);

        jobNode.setAttribute("id", jobID);
        editNode.setAttribute("id", editID);
        archiveNode.setAttribute("id", archiveID);
        checkbox.setAttribute("id", checkID);
        checkbox.setAttribute("type", "checkbox");

        editNode.addEventListener("click", editJobFN);
        archiveNode.addEventListener("click", archiveJobFN);

        checkbox.addEventListener("click", checkboxClickedFN);
    }
};

//add event listeners for various buttons
document.getElementById("submitted-status-only").addEventListener("click", displaySelectStatusFN);
document.getElementById("in-progress-status-only").addEventListener("click", displaySelectStatusFN);
document.getElementById("completed-status-only").addEventListener("click", displaySelectStatusFN);
document.getElementById("submit-btn").addEventListener("click", submitJobEditFN)
document.getElementById("batch-update-in-progress").addEventListener("click", batchUpdate);
document.getElementById("batch-update-completed").addEventListener("click", batchUpdate);