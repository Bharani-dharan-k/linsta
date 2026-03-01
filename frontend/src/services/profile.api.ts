// Profile API service
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuthHeader, getApiUrl } from './api';

export interface Experience {
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
}

export interface Education {
  school: string;
  degree: string;
  field?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
}

export interface UserProfile {
  _id: string;
  userId: string;
  headline?: string;
  bio?: string;
  location?: string;
  website?: string;
  university?: string;
  course?: string;
  year?: string;
  skills: string[];
  interests: string[];
  profileImageUrl?: string;
  coverImageUrl?: string;
  openToWork?: boolean;
  openToWorkRoles?: string[];
  experience?: Experience[];
  education?: Education[];
}

export interface UserProfileResponse {
  user: {
    id: string;
    name: string;
    email: string;
    createdAt: string;
  };
  profile?: UserProfile;
}

export const profileApi = {
  // Get user profile
  getProfile: async (): Promise<UserProfileResponse> => {
    console.log('📱 Fetching user profile...');
    try {
      const apiUrl = await getApiUrl();
      const response = await fetch(`${apiUrl}/api/users/profile`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(await getAuthHeader()),
        },
      });

      if (!response.ok) {
        const error = await response.json();
        if (response.status === 401) {
          // Token is invalid/expired - clear auth and force re-login
          await AsyncStorage.removeItem('token');
          await AsyncStorage.removeItem('user');
          console.error('🚫 Token expired - please log in again');
          throw new Error('Session expired. Please log in again.');
        }
        console.error('❌ Get profile error:', error);
        throw new Error(error.error || 'Failed to fetch profile');
      }

      const data = await response.json();
      console.log('✅ Profile fetched successfully');
      return data;
    } catch (error: any) {
      console.error('❌ Get profile error:', error);
      throw error;
    }
  },

  // Update user profile
  updateProfile: async (profileData: Partial<UserProfile>): Promise<UserProfileResponse> => {
    console.log('📱 Updating user profile...');
    try {
      const apiUrl = await getApiUrl();
      const response = await fetch(`${apiUrl}/api/users/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(await getAuthHeader()),
        },
        body: JSON.stringify(profileData),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('❌ Update profile error:', error);
        throw new Error(error.error || 'Failed to update profile');
      }

      const data = await response.json();
      console.log('✅ Profile updated successfully');
      return data;
    } catch (error: any) {
      console.error('❌ Update profile error:', error);
      throw error;
    }
  },

  // Get user profile by ID (public view)
  getUserProfile: async (userId: string): Promise<UserProfileResponse> => {
    console.log('📱 Fetching user profile for:', userId);
    try {
      const apiUrl = await getApiUrl();
      const response = await fetch(`${apiUrl}/api/users/${userId}/profile`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(await getAuthHeader()),
        },
      });

      if (!response.ok) {
        const error = await response.json();
        console.error('❌ Get user profile error:', error);
        throw new Error(error.error || 'Failed to fetch user profile');
      }

      const data = await response.json();
      console.log('✅ User profile fetched successfully');
      return data;
    } catch (error: any) {
      console.error('❌ Get user profile error:', error);
      throw error;
    }
  },

  // Upload profile image
  uploadProfileImage: async (imageUri: string): Promise<UserProfileResponse> => {
    try {
      console.log('📱 Uploading profile image...', imageUri);

      const apiUrl = await getApiUrl();
      const authHeader = await getAuthHeader();

      // Create FormData
      const formData = new FormData();

      // Get filename and type
      const filename = imageUri.split('/').pop() || 'profile.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';

      // Create file object for React Native
      const file = {
        uri: imageUri,
        name: filename,
        type,
      };

      console.log('📤 Uploading file:', file);

      // Append image to FormData - React Native format
      formData.append('profileImage', file as any);

      // Use fetch API for React Native compatibility
      const response = await fetch(`${apiUrl}/api/users/profile/image`, {
        method: 'POST',
        headers: {
          'Authorization': authHeader.Authorization || '',
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Upload failed' }));
        console.error('❌ Upload profile image error:', errorData);
        throw new Error(errorData.error || 'Failed to upload profile image');
      }

      const data = await response.json();
      console.log('✅ Profile image uploaded successfully');
      return data;
    } catch (error: any) {
      console.error('❌ Upload profile image error:', error);
      throw error;
    }
  },

  // Upload cover image
  uploadCoverImage: async (imageUri: string): Promise<UserProfileResponse> => {
    try {
      console.log('📱 Uploading cover image...', imageUri);

      const apiUrl = await getApiUrl();
      const authHeader = await getAuthHeader();

      // Create FormData
      const formData = new FormData();

      // Get filename and type
      const filename = imageUri.split('/').pop() || 'cover.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';

      // Create file object for React Native
      const file = {
        uri: imageUri,
        name: filename,
        type,
      };

      console.log('📤 Uploading cover file:', file);

      // Append image to FormData - React Native format
      formData.append('coverImage', file as any);

      // Use fetch API for React Native compatibility
      const response = await fetch(`${apiUrl}/api/users/profile/cover`, {
        method: 'POST',
        headers: {
          'Authorization': authHeader.Authorization || '',
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Upload failed' }));
        console.error('❌ Upload cover image error:', errorData);
        throw new Error(errorData.error || 'Failed to upload cover image');
      }

      const data = await response.json();
      console.log('✅ Cover image uploaded successfully');
      return data;
    } catch (error: any) {
      console.error('❌ Upload cover image error:', error);
      throw error;
    }
  },
};
