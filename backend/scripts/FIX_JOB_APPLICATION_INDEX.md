# Fix Job Application Index Issue

## Problem
The job applications collection has an old index using field names `jobId` and `applicantId`, but the current schema uses `job` and `applicant`. This causes a duplicate key error when trying to apply for jobs.

Error message:
```
E11000 duplicate key error collection: test.jobapplications index: jobId_1_applicantId_1 dup key: { jobId: null, applicantId: null }
```

## Solution

### Option 1: Run the automated script
```bash
cd backend
node scripts/fix-job-application-index.js
```

### Option 2: Manual fix using MongoDB Shell

1. Connect to your MongoDB database:
```bash
mongosh mongodb://localhost:27017/test
```

2. Drop the old index:
```javascript
db.jobapplications.dropIndex("jobId_1_applicantId_1")
```

3. Create the new index:
```javascript
db.jobapplications.createIndex({ job: 1, applicant: 1 }, { unique: true })
```

4. Verify indexes:
```javascript
db.jobapplications.getIndexes()
```

### Option 3: Use MongoDB Compass

1. Open MongoDB Compass and connect to your database
2. Navigate to the `jobapplications` collection
3. Go to the "Indexes" tab
4. Delete the index named `jobId_1_applicantId_1`
5. Create a new index with fields:
   - `job: 1`
   - `applicant: 1`
   - Set as unique index

## Verification

After fixing the index, try applying for a job again. The error should be resolved.

## Additional Notes

- The schema in `job-application.model.ts` uses `job` and `applicant` as field names
- The unique compound index ensures one application per user per job
- This issue likely occurred due to a schema change without migrating the database indexes
