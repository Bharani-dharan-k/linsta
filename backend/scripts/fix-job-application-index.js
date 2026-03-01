/**
 * Script to fix Job Application index issue
 * Run this with: node scripts/fix-job-application-index.js
 */

const mongoose = require('mongoose');

// Update this with your MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/test';

async function fixJobApplicationIndex() {
    try {
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        const db = mongoose.connection.db;
        const collection = db.collection('jobapplications');

        // List all indexes
        console.log('\n📋 Current indexes:');
        const indexes = await collection.indexes();
        console.log(JSON.stringify(indexes, null, 2));

        // Drop the old index with jobId and applicantId
        try {
            console.log('\n🗑️  Dropping old index: jobId_1_applicantId_1');
            await collection.dropIndex('jobId_1_applicantId_1');
            console.log('✅ Old index dropped successfully');
        } catch (error) {
            if (error.code === 27 || error.codeName === 'IndexNotFound') {
                console.log('ℹ️  Index jobId_1_applicantId_1 not found (already removed or never existed)');
            } else {
                throw error;
            }
        }

        // Create the new index with job and applicant
        console.log('\n🔧 Creating new index: job_1_applicant_1');
        await collection.createIndex({ job: 1, applicant: 1 }, { unique: true });
        console.log('✅ New index created successfully');

        // List all indexes again
        console.log('\n📋 Updated indexes:');
        const updatedIndexes = await collection.indexes();
        console.log(JSON.stringify(updatedIndexes, null, 2));

        console.log('\n✨ Index fix completed successfully!');
    } catch (error) {
        console.error('❌ Error fixing index:', error);
    } finally {
        await mongoose.connection.close();
        console.log('\n🔌 Disconnected from MongoDB');
    }
}

fixJobApplicationIndex();
