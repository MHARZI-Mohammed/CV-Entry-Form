const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const cvPreview = document.getElementById('cvPreview');

generateBtn.addEventListener('click', () => {
  // Get values
  const style = document.querySelector('input[name="cvStyle"]:checked').value;
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const age = document.getElementById('age').value;
  const address = document.getElementById('address').value;
  const title = document.getElementById('resumeTitle').value;
  const objective = document.getElementById('objective').value;
  const eduDegree = document.getElementById('eduDegree').value;
  const eduInstitution = document.getElementById('eduInstitution').value;
  const eduYear = document.getElementById('eduYear').value;
  const techSkills = document.getElementById('techSkills').value;
  const otherSkills = document.getElementById('otherSkills').value;

  // Build CV HTML based on style
  let cvHTML = `<div class="cv ${style}">
    <h2>${firstName} ${lastName}</h2>
    <h3>${title}</h3>
    <p><strong>Age:</strong> ${age} | <strong>Address:</strong> ${address}</p>
    <h4>Career Objective</h4>
    <p>${objective}</p>
    <h4>Education</h4>
    <p>${eduDegree} - ${eduInstitution} (${eduYear})</p>
    <h4>Technical Skills</h4>
    <p>${techSkills}</p>
    <h4>Other Skills</h4>
    <p>${otherSkills}</p>
  </div>`;

  cvPreview.innerHTML = cvHTML;
  downloadBtn.style.display = 'inline-block';
});

// Download PDF
downloadBtn.addEventListener('click', () => {
  html2pdf().from(cvPreview).set({
    margin: 0.5,
    filename: 'my_cv.pdf',
    html2canvas: { scale: 2 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
  }).save();
});