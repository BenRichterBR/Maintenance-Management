//display accepted information to the user
const jobDisplayerFN = (formData) => {
    document.getElementById("job-adder").innerHTML = `Your job, ${formData.title}, at ${formData.location}, has been successfully created. <br> Description: ${formData.description} Priority: ${formData.priority}`;
};

//format form data, then send it to the API to create a new job
async function submitJobFN(e) {
    e.preventDefault();

    const formData = {
        title: document.getElementById("title").value,
        description: document.getElementById("description").value,
        location: document.getElementById("location").value,
        priority: Number(document.getElementById("priority").value),
    };

    await fetch("http://localhost:8000/jobs/newjob/",{ 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
    });

    jobDisplayerFN(formData);
};

//add event listener to submit button
document.getElementById("submit-btn").addEventListener("click", submitJobFN);