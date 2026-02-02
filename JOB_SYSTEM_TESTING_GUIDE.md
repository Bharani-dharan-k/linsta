# 🧪 Job System Testing Guide

## Quick Test Steps

### 1. Start Backend (if not running)
```powershell
cd d:\intern\backend
npm run dev
```

**Expected Output:**
```
Server running on port 5000
MongoDB connected successfully
```

---

### 2. Start Frontend App
```powershell
cd d:\intern\frontend
npx expo start
```

Then press:
- `a` for Android emulator
- Scan QR code for physical device

---

### 3. Test Job Listing Screen

**Steps:**
1. Open the app
2. Navigate to **Jobs** screen (from bottom navigation or home screen)
3. You should see:
   - ✅ Header with search bar
   - ✅ Filter chips (All, Remote, Full-time, ₹10L+)
   - ✅ Stats cards (Jobs Found: 0, Saved: 12, Applied: 8)
   - ✅ "No jobs found" message (empty state)
   - ✅ Blue FAB (+) button at bottom-right

**If you see empty state** ✅ - This is CORRECT! Database is empty initially.

**Pull-to-refresh:**
- Pull down the screen to refresh
- You should see a loading spinner

---

### 4. Test Job Creation

**Steps:**
1. Tap the **blue FAB (+) button** at bottom-right
2. You'll see 7-step form wizard

#### Step 1: Basic Info
- Job Title: `Senior React Native Developer`
- Company Name: `Tech Corp`
- Department: `Engineering`
- Job Type: Select `Full-time`
- Work Mode: Select `Remote`
- Tap **Next**

#### Step 2: Description
- Job Description: Enter a brief description
  ```
  We are looking for an experienced React Native developer to join our team.
  ```
- Tap **Next**

#### Step 3: Requirements
- Education: Select `Bachelor's`
- Experience: Min `2`, Max `5` years
- Skills: Add skills like `React Native`, `TypeScript`, `Redux`
- Tap **Next**

#### Step 4: Compensation
- Salary Min: `1000000` (₹10L)
- Salary Max: `1500000` (₹15L)
- Benefits: Add `Health Insurance`, `Remote Work`
- Tap **Next**

#### Step 5: Hiring Details
- Number of Openings: `2`
- Application Deadline: Select a future date
- Contact Email: `hr@techcorp.com`
- Tap **Next**

#### Step 6: Additional Info
- Company Website: `https://techcorp.com`
- Application Instructions: `Apply with your resume`
- Tap **Next**

#### Step 7: Review & Publish
- Review all details
- Tap **Publish Job**

**Expected:**
- ✅ Loading spinner appears
- ✅ Success alert: "Your job has been published successfully."
- ✅ Navigates back to Jobs screen
- ✅ New job appears in the list!

---

### 5. Verify Job in List

**After creating job:**
1. You should be back on Jobs screen
2. Stats should show: **Jobs Found: 1**
3. You should see a job card with:
   - ✅ Job title: "Senior React Native Developer"
   - ✅ Company: "Tech Corp"
   - ✅ Location and salary
   - ✅ Match percentage badge
   - ✅ Tags: Remote, Full-time
   - ✅ "Quick Apply" button

---

### 6. Test Filters

**Filter by Remote:**
1. Tap the **Remote** chip at the top
2. Should only show remote jobs

**Filter by Full-time:**
1. Tap the **Full-time** chip
2. Should only show full-time jobs

**All Jobs:**
1. Tap the **All** chip
2. Shows all jobs

---

### 7. Test Pull-to-Refresh

**Steps:**
1. Pull down the jobs list
2. Should see loading spinner
3. Jobs refresh from backend

---

## 🐛 Troubleshooting

### Issue: "Network request failed"
**Solution:**
1. Check backend is running
2. Run: `ipconfig` and verify IP is `10.123.111.61`
3. If IP changed, update `frontend/src/services/api.ts`
4. Restart app

### Issue: "No authentication token found"
**Solution:**
1. You need to log in first!
2. Go to Login screen
3. Create account or log in
4. Then try creating job again

### Issue: Jobs list is empty after creation
**Solution:**
1. Pull down to refresh
2. Check backend terminal for errors
3. Verify job was saved: `curl http://10.123.111.61:5000/api/jobs`

### Issue: Form validation errors
**Solution:**
1. Fill ALL required fields in all 7 steps
2. Check for red error messages
3. Fix errors and try again

---

## 📊 Backend Verification

### Check Jobs in Database
```powershell
# Get all jobs
curl http://10.123.111.61:5000/api/jobs

# Expected response:
{
  "success": true,
  "jobs": [
    {
      "_id": "...",
      "title": "Senior React Native Developer",
      "company": "Tech Corp",
      ...
    }
  ],
  "total": 1,
  "page": 1,
  "totalPages": 1
}
```

### Check Single Job
```powershell
# Replace JOB_ID with actual ID from above response
curl http://10.123.111.61:5000/api/jobs/JOB_ID
```

---

## ✅ Success Criteria

Job system integration is successful if:
- ✅ Jobs screen loads without errors
- ✅ Empty state shows when no jobs
- ✅ Can create job through 7-step form
- ✅ Job appears in list after creation
- ✅ Jobs persist after app restart (saved in MongoDB)
- ✅ Pull-to-refresh works
- ✅ Filters work
- ✅ Loading states show properly
- ✅ Backend API responds correctly

---

## 🎯 Next Features to Test

Once basic job listing and creation work:

1. **Job Detail Screen**
   - Tap on a job card
   - Should show full job details

2. **Quick Apply**
   - Tap "Quick Apply" button
   - Should require login
   - Should submit application

3. **Applications Screen**
   - Navigate to Applications
   - Should show jobs you applied to

4. **Search Jobs**
   - Use search bar
   - Should filter jobs by keyword

---

## 📝 Test Results Template

Copy this and fill in your results:

```
## Test Results - [Date]

### Backend Status
- [ ] Backend running on port 5000
- [ ] MongoDB connected
- [ ] API /health returns 200 OK
- [ ] API /api/jobs returns empty array

### Frontend Status
- [ ] App starts without errors
- [ ] Jobs screen loads
- [ ] Empty state shows correctly
- [ ] FAB button visible

### Job Creation
- [ ] Can open create job screen
- [ ] Can fill all 7 steps
- [ ] Validation works
- [ ] Can publish job
- [ ] Success alert shows
- [ ] Redirects to jobs list

### Job Listing
- [ ] New job appears in list
- [ ] Job card shows correct data
- [ ] Stats update correctly
- [ ] Pull-to-refresh works

### Filters
- [ ] All filter works
- [ ] Remote filter works
- [ ] Full-time filter works

### Issues Found
1. [Describe any issues]

### Notes
[Any additional observations]
```

---

## 🚀 Ready to Test!

Everything is set up and ready. Start testing and report any issues!
