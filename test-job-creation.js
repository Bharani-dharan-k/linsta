/**
 * Test Job Creation
 * Script to test the job creation API
 */

const BASE_URL = 'http://10.123.111.61:5000';

async function testJobCreation() {
    console.log('🧪 Testing Job Creation API\n');

    // Step 1: Login to get token
    console.log('1️⃣ Logging in...');
    try {
        const loginResponse = await fetch(`${BASE_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: 'test@example.com',
                password: 'Test@1234',
            }),
        });

        if (!loginResponse.ok) {
            console.log('❌ Login failed. Creating new user...');
            
            // Create user first
            const signupResponse = await fetch(`${BASE_URL}/api/auth/signup`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: 'Test User',
                    email: 'test@example.com',
                    password: 'Test@1234',
                }),
            });

            if (!signupResponse.ok) {
                const error = await signupResponse.json();
                console.error('❌ Signup failed:', error);
                return;
            }

            const signupData = await signupResponse.json();
            console.log('✅ User created successfully');
            var token = signupData.token;
        } else {
            const loginData = await loginResponse.json();
            console.log('✅ Login successful');
            var token = loginData.token;
        }

        console.log('🔑 Token:', token.substring(0, 20) + '...\n');

        // Step 2: Create a test job
        console.log('2️⃣ Creating test job...');
        
        const jobData = {
            title: 'Senior React Native Developer',
            company: 'Tech Corp',
            location: 'Remote',
            type: 'Full-time',
            level: 'Senior',
            salary: '₹10L - ₹15L yearly',
            description: 'We are looking for an experienced React Native developer to join our team and build amazing mobile applications.',
            requirements: [
                'Education: Bachelor\'s Degree',
                'Experience: 3-5 years',
                'Skills: React Native, TypeScript, Redux, REST APIs',
                'Certifications: AWS Certified (preferred)'
            ],
        };

        console.log('📤 Job data:', JSON.stringify(jobData, null, 2));

        const createResponse = await fetch(`${BASE_URL}/api/jobs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(jobData),
        });

        if (!createResponse.ok) {
            const error = await createResponse.json();
            console.error('❌ Job creation failed:', error);
            return;
        }

        const createdJob = await createResponse.json();
        console.log('✅ Job created successfully!');
        console.log('📋 Created job:', JSON.stringify(createdJob, null, 2));

        // Step 3: Fetch all jobs
        console.log('\n3️⃣ Fetching all jobs...');
        const getJobsResponse = await fetch(`${BASE_URL}/api/jobs`);
        const jobsList = await getJobsResponse.json();
        console.log('✅ Jobs fetched:', jobsList.total, 'jobs found');
        console.log('📋 Jobs:', JSON.stringify(jobsList, null, 2));

        console.log('\n✨ All tests passed! ✨');
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        console.error('Stack:', error.stack);
    }
}

// Run the test
testJobCreation();
