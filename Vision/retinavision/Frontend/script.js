document.addEventListener('DOMContentLoaded', function () {
    // Image Upload Functionality
    const uploadArea = document.getElementById('upload-area');
    const retinalImageInput = document.getElementById('retinal-image');
    const imagePreview = document.getElementById('image-preview');
    const resultImagePreview = document.getElementById('result-image-preview');
    const severityIndicator = document.getElementById('severity-indicator');
    const resultTitle = document.getElementById('result-title');
    const resultDescription = document.getElementById('result-description');
    const resultInfo = document.getElementById('result-info');
    const downloadBtn = document.getElementById('download-btn');
    const aiResultSelect = document.getElementById('ai-result');
    const startBtn = document.getElementById("startScreeningBtn");
    
    startBtn.addEventListener("click", function (event) {
        event.preventDefault();
        
        const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
        
        if (isLoggedIn) {
            // If logged in, scroll to form section
            document.getElementById('form-section').scrollIntoView({
                behavior: 'smooth'
            });
        } else {
            // If not logged in, redirect to login page
            alert("Please login to start screening.");
            window.location.href = "login.html";
        }
    });


    // Drag and drop functionality
    uploadArea.addEventListener('click', function () {
        retinalImageInput.click();
    });

    uploadArea.addEventListener('dragover', function (e) {
        e.preventDefault();
        this.style.borderColor = '#4a6fa5';
        this.style.backgroundColor = 'rgba(79, 195, 247, 0.1)';
    });

    uploadArea.addEventListener('dragleave', function (e) {
        e.preventDefault();
        this.style.borderColor = '#6c757d';
        this.style.backgroundColor = 'transparent';
    });

    uploadArea.addEventListener('drop', function (e) {
        e.preventDefault();
        this.style.borderColor = '#6c757d';
        this.style.backgroundColor = 'transparent';

        if (e.dataTransfer.files.length) {
            retinalImageInput.files = e.dataTransfer.files;
            handleImageUpload(e.dataTransfer.files[0]);
        }
    });

    retinalImageInput.addEventListener('change', function () {
        if (this.files && this.files[0]) {
            handleImageUpload(this.files[0]);
        }
    });

    function handleImageUpload(file) {
        // Check if the file is an image
        if (!file.type.match('image.*')) {
            alert('Please upload an image file');
            return;
        }

        const reader = new FileReader();

        reader.onload = function (e) {
            // Display preview in form
            imagePreview.style.display = 'block';
            imagePreview.innerHTML = `<img src="${e.target.result}" alt="Retinal Image Preview">`;

            // Display preview in results section
            resultImagePreview.innerHTML = `<img src="${e.target.result}" alt="Retinal Image Result">`;

            // Simulate AI analysis (in a real app, this would be an API call)
            setTimeout(() => {
                simulateAIAnalysis();
            }, 1500);
        };

        reader.readAsDataURL(file);
    }

    // Simulate AI analysis (random result for demo)
    function simulateAIAnalysis() {
        const severities = ['normal', 'mild', 'moderate', 'severe', 'proliferative'];
        const randomSeverity = severities[Math.floor(Math.random() * severities.length)];

        // Update UI based on result
        updateResultsUI(randomSeverity);

        // Set the AI result in the form
        aiResultSelect.value = randomSeverity;
    }

    // Update results UI based on severity
    function updateResultsUI(severity) {
        // Update severity indicator
        const severityPercent = {
            normal: 0,
            mild: 25,
            moderate: 50,
            severe: 75,
            proliferative: 100
        }[severity];

        severityIndicator.style.width = `${severityPercent}%`;

        // Update result title and description
        const severityTitles = {
            normal: 'No Diabetic Retinopathy Detected',
            mild: 'Mild Non-Proliferative Diabetic Retinopathy',
            moderate: 'Moderate Non-Proliferative Diabetic Retinopathy',
            severe: 'Severe Non-Proliferative Diabetic Retinopathy',
            proliferative: 'Proliferative Diabetic Retinopathy'
        };

        const severityDescriptions = {
            normal: 'No signs of diabetic retinopathy were detected in the retinal image.',
            mild: 'Early stage of diabetic retinopathy with microaneurysms present.',
            moderate: 'More extensive damage with blocked blood vessels affecting the retina.',
            severe: 'Significant damage with many blocked blood vessels leading to retinal ischemia.',
            proliferative: 'Advanced stage with new, fragile blood vessels growing on the retina.'
        };

        const severityRecommendations = {
            normal: 'Continue regular annual eye exams as part of diabetes management.',
            mild: 'Schedule a follow-up in 6-12 months. Maintain good blood sugar control.',
            moderate: 'Schedule a follow-up in 3-6 months. Consider referral to a specialist.',
            severe: 'Urgent referral to an ophthalmologist required. High risk of progression.',
            proliferative: 'Immediate treatment required. High risk of vision loss without intervention.'
        };

        resultTitle.textContent = severityTitles[severity];
        resultDescription.textContent = severityDescriptions[severity];

        // Update result info
        resultInfo.innerHTML = `
            <div class="severity-info ${severity}">
                <h4>Recommendation</h4>
                <p>${severityRecommendations[severity]}</p>
            </div>
            <div class="severity-details">
                <h4>Characteristics</h4>
                <ul>
                    ${getSeverityCharacteristics(severity)}
                </ul>
            </div>
        `;

        // Enable download button
        downloadBtn.disabled = false;
    }

    // Get characteristics based on severity
    function getSeverityCharacteristics(severity) {
        const characteristics = {
            normal: [
                'No microaneurysms or hemorrhages',
                'Normal retinal appearance',
                'No signs of vascular abnormalities'
            ],
            mild: [
                'Microaneurysms present',
                'Few small hemorrhages',
                'Mild vascular abnormalities',
                'No signs of retinal ischemia'
            ],
            moderate: [
                'More numerous microaneurysms',
                'Intraretinal hemorrhages',
                'Cotton wool spots may be present',
                'Venous beading in 1-2 quadrants'
            ],
            severe: [
                'Extensive intraretinal hemorrhages',
                'Venous beading in 3+ quadrants',
                'Intraretinal microvascular abnormalities (IRMA)',
                'Significant retinal ischemia'
            ],
            proliferative: [
                'Neovascularization (new blood vessel growth)',
                'Vitreous/preretinal hemorrhages',
                'Fibrovascular proliferation',
                'High risk of retinal detachment'
            ]
        };

        return characteristics[severity].map(item => `<li>${item}</li>`).join('');
    }

    // Form submission
    const patientForm = document.getElementById('patient-form');

    patientForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Validate form
        if (!this.checkValidity()) {
            alert('Please fill in all required fields');
            return;
        }

        // Show loading state
        const submitBtn = document.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;

        try {
            // Create FormData object
            const formData = new FormData(this);

            // // 1. Save to localStorage (client-side)
            // saveFormDataLocally(formData);

            // 2. Send to server (in a real application)
            await submitFormToServer(formData);

            // Show success message
            alert('Form submitted successfully!');

            // Scroll to results section
            document.getElementById('results-section').scrollIntoView({
                behavior: 'smooth'
            });

            // Enable download button now that we have data
            document.getElementById('download-btn').disabled = false;
        } catch (error) {
            console.error('Submission error:', error);
            alert('Error submitting form. Data saved locally. Please try again later.');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });

    //Save button functionality
    const saveBtn = document.querySelector('.save-btn');

    saveBtn.addEventListener('click', function () {
        const formData = new FormData(patientForm);
        saveFormDataLocally(formData);
        alert('Form data saved locally');
    });

    // Function to save form data to localStorage
    function saveFormDataLocally(formData) {
        try {
            // Convert FormData to plain object
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });

            // Handle file upload separately
            const fileInput = document.getElementById('retinal-image');
            if (fileInput.files.length > 0) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    formObject['retinal-image-data'] = e.target.result;
                    localStorage.setItem('patientFormData', JSON.stringify(formObject));
                };
                reader.readAsDataURL(fileInput.files[0]);
            } else {
                localStorage.setItem('patientFormData', JSON.stringify(formObject));
            }
        } catch (error) {
            console.error('Error saving locally:', error);
        }
    }

    // Function to submit data to server (simulated)
    async function submitFormToServer(formData) {
        const plainData = {};
        formData.forEach((value, key) => {
            // Skip image upload for now
            if (key !== 'retinal-image') {
                plainData[key] = value;
            }
        });

        const response = await fetch('http://localhost:5000/api/v1/forms', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(plainData)
        });

        if (!response.ok) {
            throw new Error('Failed to submit form');
        }

        return await response.json();
    }


    // Load saved data when page loads
    document.addEventListener('DOMContentLoaded', function () {
        const savedData = localStorage.getItem('patientFormData');
        if (savedData) {
            try {
                const formObject = JSON.parse(savedData);

                // Populate form fields
                Object.entries(formObject).forEach(([key, value]) => {
                    if (key === 'retinal-image-data') {
                        // Handle image preview
                        const preview = document.getElementById('image-preview');
                        preview.style.display = 'block';
                        preview.innerHTML = `<img src="${value}" alt="Retinal Image Preview">`;

                        const resultPreview = document.getElementById('result-image-preview');
                        resultPreview.innerHTML = `<img src="${value}" alt="Retinal Image Result">`;

                        // Enable download button
                        document.getElementById('download-btn').disabled = false;
                    } else {
                        const input = patientForm.querySelector(`[name="${key}"]`);
                        if (input) {
                            input.value = value;
                        }
                    }
                });

                console.log('Form data loaded from local storage');
            } catch (error) {
                console.error('Error loading saved data:', error);
            }
        }
    });
    // Download report functionality
    downloadBtn.addEventListener('click', async function () {
        if (this.disabled) return;

        // Show loading state
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating Report...';
        this.disabled = true;

        try {
            // Generate and download the PDF
            await generatePDFReport();
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Error generating report. Please try again.');
            alert(`Failed to generate report. Reason: ${error.message}`);
        } finally {
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 1000);
        }
    });

    async function loadJsPDF() {
        return new Promise((resolve, reject) => {
            if (window.jspdf?.jsPDF || window.jspdf?.default?.jsPDF) {
                // Already loaded
                resolve(window.jspdf.jsPDF || window.jspdf.default.jsPDF);
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
            script.onload = () => {
                const jsPDF = window.jspdf?.jsPDF || window.jspdf?.default?.jsPDF;
                if (!jsPDF) {
                    reject(new Error('jsPDF loaded but not found.'));
                } else {
                    resolve(jsPDF);
                }
            };
            script.onerror = () => reject(new Error('Failed to load jsPDF.'));
            document.head.appendChild(script);
        });
    }


    async function generatePDFReport() {

        const jsPDF = await loadJsPDF();
        const doc = new jsPDF();

        let yPosition = 20; // Initial Y position
        const margin = 20; // Left margin
        const pageWidth = doc.internal.pageSize.getWidth();
        const lineHeight = 7;
        const sectionSpacing = 15;

        // 2. Get all form data
        const form = document.getElementById('patient-form');
        const formData = new FormData(form);
        const formValues = Object.fromEntries(formData.entries());

        // 3. Add Report Header
        doc.setFontSize(20);
        doc.setTextColor(40, 53, 147);
        doc.text('RetinaVision - Diabetic Retinopathy Report', pageWidth / 2, yPosition, { align: 'center' });
        yPosition += 15;

        doc.setFontSize(12);
        doc.setTextColor(100, 100, 100);
        doc.text(`Report Date: ${new Date().toLocaleDateString()}`, margin, yPosition);
        doc.text(`Report ID: ${Math.random().toString(36).substring(2, 10).toUpperCase()}`, pageWidth - margin, yPosition, { align: 'right' });
        yPosition += sectionSpacing;

        // 4. Patient Information Section
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.text('1. Patient Information', margin, yPosition);
        yPosition += 10;

        doc.setFontSize(12);
        const patientInfo = [
            `Full Name: ${formValues['full-name'] || 'Not provided'}`,
            `Age: ${formValues.age || 'Not provided'}`,
            `Gender: ${formValues.gender || 'Not provided'}`,
            `Contact: ${formValues['contact-number'] || 'Not provided'}`,
            `Email: ${formValues.email || 'Not provided'}`,
            `Address: ${formValues.address || 'Not provided'}`
        ];

        patientInfo.forEach(info => {
            if (yPosition > 280) { // Check if we need a new page
                doc.addPage();
                yPosition = 20;
            }
            doc.text(info, margin, yPosition);
            yPosition += lineHeight;
        });
        yPosition += sectionSpacing;

        // 5. Medical History Section
        doc.setFontSize(14);
        doc.text('2. Medical History', margin, yPosition);
        yPosition += 10;

        doc.setFontSize(12);
        const medicalHistory = [
            `Existing Conditions: ${formValues['eye-conditions'] || 'None reported'}`,
            `Previous Surgeries: ${formValues['previous-surgeries'] || 'None reported'}`,
            `Family History: ${formValues['family-history'] || 'None reported'}`,
            `Current Medications: ${formValues['current-medications'] || 'None reported'}`
        ];

        medicalHistory.forEach(history => {
            if (yPosition > 280) {
                doc.addPage();
                yPosition = 20;
            }
            doc.text(history, margin, yPosition);
            yPosition += lineHeight;
        });
        yPosition += sectionSpacing;

        // 6. Examination Results Section
        doc.setFontSize(14);
        doc.text('3. Examination Results', margin, yPosition);
        yPosition += 10;

        doc.setFontSize(12);
        const severity = formValues['ai-result'] || 'normal';
        const severityText = {
            normal: 'No Diabetic Retinopathy',
            mild: 'Mild Non-Proliferative DR',
            moderate: 'Moderate Non-Proliferative DR',
            severe: 'Severe Non-Proliferative DR',
            proliferative: 'Proliferative DR'
        }[severity] || 'Not Specified';

        const examResults = [
            `AI Detection Result: ${severityText}`,
            `Doctor's Diagnosis: ${formValues['doctor-diagnosis'] || 'Pending'}`,
            `Severity Level: ${formValues['severity-level'] || 'Not specified'}`
        ];

        examResults.forEach(result => {
            if (yPosition > 280) {
                doc.addPage();
                yPosition = 20;
            }
            doc.text(result, margin, yPosition);
            yPosition += lineHeight;
        });

        // Add severity visualization
        yPosition += 5;
        if (yPosition > 260) {
            doc.addPage();
            yPosition = 20;
        }

        // Severity bar background
        doc.setDrawColor(200, 200, 200);
        doc.setFillColor(200, 200, 200);
        doc.rect(margin, yPosition, pageWidth - 2 * margin, 10, 'F');

        // Severity indicator
        const severityWidth = {
            normal: 0,
            mild: (pageWidth - 2 * margin) * 0.25,
            moderate: (pageWidth - 2 * margin) * 0.5,
            severe: (pageWidth - 2 * margin) * 0.75,
            proliferative: pageWidth - 2 * margin
        }[severity] || 0;

        const severityColor = {
            normal: [42, 157, 143],    // #2a9d8f
            mild: [138, 201, 38],      // #8ac926
            moderate: [247, 127, 0],   // #f77f00
            severe: [239, 71, 111],    // #ef476f
            proliferative: [231, 29, 54] // #e71d36
        }[severity] || [100, 100, 100];

        doc.setFillColor(...severityColor);
        doc.rect(margin, yPosition, severityWidth, 10, 'F');
        yPosition += 15;

        // Severity labels
        doc.setFontSize(8);
        const labels = ['Normal', 'Mild', 'Moderate', 'Severe', 'Proliferative'];
        const labelSpacing = (pageWidth - 2 * margin) / (labels.length - 1);

        labels.forEach((label, index) => {
            doc.text(label, margin + (index * labelSpacing), yPosition, { align: 'center' });
        });
        yPosition += sectionSpacing;

        const imageInput = document.getElementById('retinal-image');
        if (imageInput.files.length > 0) {
            try {
                if (yPosition > 200) {
                    doc.addPage();
                    yPosition = 20;
                }

                const imageData = await new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = () => resolve(reader.result);
                    reader.onerror = reject;
                    reader.readAsDataURL(imageInput.files[0]);
                });

                doc.setFontSize(12);
                doc.text('Retinal Image:', margin, yPosition);
                yPosition += 5;

                // Add image with fixed dimensions (maintaining aspect ratio)
                const imgWidth = 100;
                const imgHeight = 75;
                doc.addImage(imageData, 'JPEG', margin, yPosition, imgWidth, imgHeight);
                yPosition += imgHeight + sectionSpacing;
            } catch (error) {
                console.error('Error adding image:', error);
            }
        }

        // 8. Treatment Plan Section
        doc.setFontSize(14);
        if (yPosition > 280) {
            doc.addPage();
            yPosition = 20;
        }
        doc.text('4. Treatment Plan', margin, yPosition);
        yPosition += 10;

        doc.setFontSize(12);
        const prescriptionLines = doc.splitTextToSize(
            formValues.prescription || 'No specific treatment recommended',
            pageWidth - 2 * margin
        );

        prescriptionLines.forEach(line => {
            if (yPosition > 280) {
                doc.addPage();
                yPosition = 20;
            }
            doc.text(line, margin, yPosition);
            yPosition += lineHeight;
        });

        if (formValues['follow-up-date']) {
            if (yPosition > 280) {
                doc.addPage();
                yPosition = 20;
            }
            doc.text(`Follow-up Date: ${formValues['follow-up-date']}`, margin, yPosition);
            yPosition += lineHeight;
        }
        yPosition += sectionSpacing;

        // 9. Additional Notes Section
        doc.setFontSize(14);
        if (yPosition > 280) {
            doc.addPage();
            yPosition = 20;
        }
        doc.text('5. Additional Notes', margin, yPosition);
        yPosition += 10;

        doc.setFontSize(12);
        const notesLines = doc.splitTextToSize(
            formValues.observations || 'No additional notes',
            pageWidth - 2 * margin
        );

        notesLines.forEach(line => {
            if (yPosition > 280) {
                doc.addPage();
                yPosition = 20;
            }
            doc.text(line, margin, yPosition);
            yPosition += lineHeight;
        });

        // 10. Recommended Actions Section
        doc.setFontSize(14);
        if (yPosition > 280) {
            doc.addPage();
            yPosition = 20;
        }
        doc.text('6. Recommended Actions', margin, yPosition);
        yPosition += 10;

        doc.setFontSize(12);
        const actionsLines = doc.splitTextToSize(
            formValues['recommended-actions'] || 'No specific actions recommended',
            pageWidth - 2 * margin
        );

        actionsLines.forEach(line => {
            if (yPosition > 280) {
                doc.addPage();
                yPosition = 20;
            }
            doc.text(line, margin, yPosition);
            yPosition += lineHeight;
        });

        // 11. Footer
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text('This report was generated by RetinaVision AI System', pageWidth / 2, 285, { align: 'center' });
        doc.text('For medical advice, please consult your ophthalmologist', pageWidth / 2, 290, { align: 'center' });

        // 12. Save the PDF
        const patientName = formValues['full-name']
            ? formValues['full-name'].replace(/\s+/g, '_')
            : 'Patient';
        doc.save(`RetinaVision_Report_${patientName}_${new Date().toISOString().slice(0, 10)}.pdf`);
    }

    // Helper function to load scripts dynamically
    function loadScript(src) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    // Helper function to get image data
    function getImageData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    // Scroll to form when clicking "Start Screening" button
    
});

