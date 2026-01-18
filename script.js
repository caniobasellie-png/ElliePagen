function toggleFields() {
    const lineNumber = document.getElementById('line_number').value.toLowerCase().trim();
    const assemblyDiv = document.getElementById('assembly_fields');
    const repairDiv = document.getElementById('repair_fields');
    const serialMulti = document.getElementById('serial_number_multi');
    const swVersion = document.getElementById('sw_version');
    const dateStarted = document.getElementById('date_started');
    const serialSingle = document.getElementById('serial_number');
    const defect = document.getElementById('defect');
    const startDate = document.getElementById('start_date');
    const targetDate = document.getElementById('target_date');

    if (lineNumber === 'repair area') {
        // Rule 3: Line Number = Repair Area -> show only Repair Area fields
        assemblyDiv.style.display = 'none';
        repairDiv.style.display = 'block';
        
        // Disable/Clear assembly-specific fields
        serialMulti.required = false; serialMulti.value = '';
        swVersion.required = false; swVersion.value = '';
        dateStarted.required = false; dateStarted.value = '';
        
        // Enable Repair Area fields
        serialSingle.required = true;
        defect.required = true;
        startDate.required = true;
        targetDate.required = true;
        
    } else if (lineNumber) {
        // Rule 3: Line Number is anything else -> show Type of Assembly fields
        assemblyDiv.style.display = 'block';
        repairDiv.style.display = 'none';
        
        // Disable/Clear repair-specific fields
        serialSingle.required = false; serialSingle.value = '';
        defect.required = false; defect.value = '';
        startDate.required = false; startDate.value = '';
        targetDate.required = false; targetDate.value = '';

        // Enable Assembly fields
        serialMulti.required = true;
        swVersion.required = true;
        dateStarted.required = true;
    } else {
        // Hide both if line number is empty
        assemblyDiv.style.display = 'none';
        repairDiv.style.display = 'none';
    }
}

function clearAllData() {
    if (confirm("Are you sure you want to clear ALL saved entries?")) {
        window.location.href = '<?php echo $_SERVER['PHP_SELF']; ?>?clear=true';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Add event listeners for dynamic field switching
    const lineNumberInput = document.getElementById('line_number');
    lineNumberInput.addEventListener('keyup', toggleFields);
    lineNumberInput.addEventListener('change', toggleFields);

    // Initial check
    toggleFields();
});