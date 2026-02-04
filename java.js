document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('student-form');
  const nameInput = document.getElementById('name');
  const ageInput = document.getElementById('age');
  const classInput = document.getElementById('class');

  const nameError = document.getElementById('name-error');
  const ageError = document.getElementById('age-error');
  const classError = document.getElementById('class-error');

  const studentsTableBody = document.querySelector('#students-table tbody');
  const noDataRow = document.getElementById('no-data-row');

  function validate() {
    let isValid = true;

    
    nameError.textContent = '';
    ageError.textContent = '';
    classError.textContent = '';

   
    if (!nameInput.value.trim()) {
      nameError.textContent = 'Name is required.';
      isValid = false;
    } else if (nameInput.value.trim().length < 3) {
      nameError.textContent = 'Name must be at least 3 characters.';
      isValid = false;
    }

    // Validate age (required, number, between 1 and 120)
    const ageVal = parseInt(ageInput.value, 10);
    if (!ageInput.value.trim()) {
      ageError.textContent = 'Age is required.';
      isValid = false;
    } else if (isNaN(ageVal) || ageVal < 17 || ageVal > 25) {
      ageError.textContent = 'Age must be a number between 16 and 25.';
      isValid = false;
    }

    // Validate class (required)
    if (!classInput.value.trim()) {
      classError.textContent = 'Class is required.';
      isValid = false;
    }

    return isValid;
  }

  function clearForm() {
    nameInput.value = '';
    ageInput.value = '';
    classInput.value = '';
  }

  function addStudentToTable(name, age, className) {
    // Remove "No students added yet" row if present
    const noDataRow = document.getElementById('no-data-row');
    if (noDataRow) {
      noDataRow.remove();
    }

    const tr = document.createElement('tr');

    const tdName = document.createElement('td');
    tdName.textContent = name;
    tr.appendChild(tdName);

    const tdAge = document.createElement('td');
    tdAge.textContent = age;
    tr.appendChild(tdAge);

    const tdClass = document.createElement('td');
    tdClass.textContent = className;
    tr.appendChild(tdClass);

    studentsTableBody.appendChild(tr);
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (validate()) {
      addStudentToTable(nameInput.value.trim(), ageInput.value.trim(), classInput.value.trim());
      clearForm();
    }
  });
});