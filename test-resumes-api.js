/**
 * Test Resume API Endpoints
 * Run with: node test-resumes-api.js
 */

const BASE_URL = 'http://localhost:5000';
let authToken = '';

async function testResumeAPI() {
  console.log('🧪 Testing Resume API Endpoints\n');

  try {
    // 1. Login to get auth token
    console.log('1️⃣  Logging in...');
    const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'test@example.com',
        password: 'password123'
      })
    });

    if (!loginRes.ok) {
      console.log('❌ Login failed. Please create a test user first.');
      console.log('   Use email: test@example.com, password: password123');
      return;
    }

    const loginData = await loginRes.json();
    authToken = loginData.token;
    console.log('✅ Logged in successfully\n');

    // 2. Get all resumes
    console.log('2️⃣  Fetching all resumes...');
    const getResumesRes = await fetch(`${BASE_URL}/api/resumes`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });

    if (getResumesRes.ok) {
      const resumes = await getResumesRes.json();
      console.log(`✅ Found ${resumes.length} resume(s)`);
      resumes.forEach((r, i) => {
        console.log(`   ${i + 1}. ${r.title} (ID: ${r._id})`);
      });
    } else {
      console.log('❌ Failed to fetch resumes:', getResumesRes.status);
    }
    console.log('');

    // 3. Create a new resume
    console.log('3️⃣  Creating a new resume...');
    const newResume = {
      title: 'Test Resume - ' + new Date().toLocaleTimeString(),
      personalInfo: {
        fullName: 'Test User',
        email: 'test@example.com',
        phone: '+1234567890',
        location: 'San Francisco, CA'
      },
      summary: 'This is a test resume created via API',
      experience: [
        {
          company: 'Test Company',
          position: 'Software Engineer',
          startDate: '2020-01-01',
          current: true,
          description: 'Working on awesome projects'
        }
      ],
      education: [
        {
          institution: 'Test University',
          degree: 'B.Tech',
          field: 'Computer Science',
          startDate: '2015-08-01',
          endDate: '2019-05-31',
          current: false
        }
      ],
      skills: ['JavaScript', 'React', 'Node.js'],
      isPublic: true
    };

    const createRes = await fetch(`${BASE_URL}/api/resumes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify(newResume)
    });

    if (createRes.ok) {
      const created = await createRes.json();
      console.log(`✅ Resume created: ${created.title} (ID: ${created._id})`);
      
      // 4. Get specific resume
      console.log('\n4️⃣  Fetching created resume...');
      const getOneRes = await fetch(`${BASE_URL}/api/resumes/${created._id}`, {
        headers: { 'Authorization': `Bearer ${authToken}` }
      });

      if (getOneRes.ok) {
        const resume = await getOneRes.json();
        console.log(`✅ Retrieved: ${resume.title}`);
        console.log(`   Skills: ${resume.skills.join(', ')}`);
      }

      // 5. Update resume
      console.log('\n5️⃣  Updating resume...');
      const updateRes = await fetch(`${BASE_URL}/api/resumes/${created._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({
          title: 'Updated Test Resume',
          skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'MongoDB']
        })
      });

      if (updateRes.ok) {
        const updated = await updateRes.json();
        console.log(`✅ Updated: ${updated.title}`);
        console.log(`   New skills: ${updated.skills.join(', ')}`);
      }

      // 6. Delete resume
      console.log('\n6️⃣  Deleting test resume...');
      const deleteRes = await fetch(`${BASE_URL}/api/resumes/${created._id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });

      if (deleteRes.ok) {
        console.log('✅ Resume deleted successfully');
      }
    } else {
      const error = await createRes.json();
      console.log('❌ Failed to create resume:', error);
    }

    console.log('\n🎉 All tests completed!');

  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

// Run tests
testResumeAPI();
