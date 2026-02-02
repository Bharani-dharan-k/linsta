/**
 * Script to create test resumes in the database
 * Run with: npx ts-node create-test-resumes.ts
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Resume } from './src/modules/resumes/resume.model';
import { User } from './src/modules/users/user.model';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/linsta';

async function createTestResumes() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Find a test user (or create one)
    let testUser = await User.findOne({ email: 'test@example.com' });
    
    if (!testUser) {
      console.log('❌ Test user not found. Please create a user first or use an existing user email.');
      process.exit(1);
    }

    console.log(`✅ Found test user: ${testUser.fullName} (${testUser.email})`);

    // Delete existing test resumes for this user
    await Resume.deleteMany({ userId: testUser._id });
    console.log('🗑️  Deleted existing test resumes');

    // Create sample resumes
    const resumes = [
      {
        userId: testUser._id,
        title: 'Software Engineer Resume',
        personalInfo: {
          fullName: testUser.fullName,
          email: testUser.email,
          phone: '+91 98765 43210',
          location: 'Bengaluru, Karnataka',
          linkedin: 'linkedin.com/in/johndoe',
          portfolio: 'johndoe.dev',
        },
        summary: 'Passionate Full-Stack Developer with 5+ years of experience building scalable web applications. Expertise in React, Node.js, and cloud technologies.',
        experience: [
          {
            company: 'TechCorp India',
            position: 'Senior Software Engineer',
            location: 'Bengaluru, Karnataka',
            startDate: '2021-06-01',
            current: true,
            description: 'Lead development of microservices architecture serving 1M+ users. Implemented CI/CD pipelines reducing deployment time by 60%.',
            achievements: [
              'Reduced API response time by 40% through optimization',
              'Architected real-time notification system handling 100K+ events/day'
            ]
          },
          {
            company: 'StartupXYZ',
            position: 'Full Stack Developer',
            location: 'Mumbai, Maharashtra',
            startDate: '2019-01-01',
            endDate: '2021-05-31',
            current: false,
            description: 'Developed customer-facing web applications using React and Node.js',
            achievements: [
              'Built e-commerce platform serving 50K+ customers',
              'Improved page load time by 35%'
            ]
          }
        ],
        education: [
          {
            institution: 'Indian Institute of Technology',
            degree: 'B.Tech',
            field: 'Computer Science',
            location: 'Delhi',
            startDate: '2015-08-01',
            endDate: '2019-05-31',
            current: false,
            gpa: '8.5/10'
          }
        ],
        skills: [
          'JavaScript', 'TypeScript', 'React', 'Node.js', 'MongoDB',
          'PostgreSQL', 'AWS', 'Docker', 'Kubernetes', 'Git'
        ],
        projects: [
          {
            name: 'Social Media Platform',
            description: 'Built a full-featured social media platform with real-time chat and notifications',
            technologies: ['React Native', 'Node.js', 'Socket.io', 'MongoDB'],
            url: 'https://github.com/johndoe/social-platform'
          }
        ],
        certifications: [
          {
            name: 'AWS Certified Solutions Architect',
            issuer: 'Amazon Web Services',
            date: '2022-03-15',
            credentialId: 'AWS-12345'
          }
        ],
        isPublic: true
      },
      {
        userId: testUser._id,
        title: 'Frontend Developer Resume',
        personalInfo: {
          fullName: testUser.fullName,
          email: testUser.email,
          phone: '+91 98765 43210',
          location: 'Bengaluru, Karnataka',
        },
        summary: 'Frontend specialist with expertise in React and modern web technologies.',
        experience: [
          {
            company: 'WebTech Solutions',
            position: 'Frontend Developer',
            location: 'Bengaluru',
            startDate: '2020-01-01',
            current: true,
            description: 'Building responsive web applications with React',
          }
        ],
        education: [
          {
            institution: 'Delhi University',
            degree: 'BCA',
            field: 'Computer Applications',
            startDate: '2016-08-01',
            endDate: '2019-05-31',
            current: false,
          }
        ],
        skills: ['React', 'JavaScript', 'CSS', 'HTML', 'Redux', 'TypeScript'],
        isPublic: false
      }
    ];

    // Insert resumes
    const createdResumes = await Resume.insertMany(resumes);
    console.log(`✅ Created ${createdResumes.length} test resumes`);

    createdResumes.forEach((resume, index) => {
      console.log(`   ${index + 1}. ${resume.title} (ID: ${resume._id})`);
    });

    console.log('\n🎉 Test resumes created successfully!');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
  }
}

// Run the script
createTestResumes();
