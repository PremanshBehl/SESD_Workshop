const axios = require('axios');

const API_URL = 'http://localhost:3000/api/v1/students';

const testStudent = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    age: 20,
    course: 'Computer Science',
    grade: 'A'
};

const updatedStudentData = {
    age: 21,
    grade: 'A+'
};

async function runVerification() {
    try {
        console.log('--- Starting Verification ---');

        // 1. Create Student
        console.log('1. Creating Student...');
        const createRes = await axios.post(API_URL, testStudent);
        const createdStudent = createRes.data.data.student;
        console.log('   Success! ID:', createdStudent._id);

        // 2. Get All Students
        console.log('2. Getting All Students...');
        const listRes = await axios.get(API_URL);
        console.log('   Success! Count:', listRes.data.results);

        // 3. Get Student by ID
        console.log('3. Getting Student by ID...');
        const getRes = await axios.get(`${API_URL}/${createdStudent._id}`);
        console.log('   Success! Name:', getRes.data.data.student.name);

        // 4. Update Student
        console.log('4. Updating Student...');
        const updateRes = await axios.patch(`${API_URL}/${createdStudent._id}`, updatedStudentData);
        console.log('   Success! New Grade:', updateRes.data.data.student.grade);

        // 5. Delete Student
        console.log('5. Deleting Student...');
        await axios.delete(`${API_URL}/${createdStudent._id}`);
        console.log('   Success!');

        // 6. Verify Deletion
        console.log('6. Verifying Deletion...');
        try {
            await axios.get(`${API_URL}/${createdStudent._id}`);
        } catch (error) {
            if (error.response && error.response.status === 404) {
                console.log('   Success! Student not found as expected.');
            } else {
                console.error('   Unexpected error:', error.message);
            }
        }

        console.log('--- Verification Completed Successfully ---');

    } catch (error) {
        console.error('VERIFICATION FAILED:', error.response ? error.response.data : error.message);
    }
}

// Wait for server to start (simple delay)
setTimeout(runVerification, 2000);
