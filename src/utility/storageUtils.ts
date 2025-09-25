// Storage utilities for AWS S3 and Buddy CDN
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import axios from 'axios';
import { STORAGE_CONFIG } from '../constants';

// AWS S3 Configuration
const s3Client = new S3Client({
  region: STORAGE_CONFIG.AWS_S3.REGION,
  credentials: {
    accessKeyId: process.env.EXPO_PUBLIC_AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.EXPO_PUBLIC_AWS_SECRET_ACCESS_KEY || '',
  },
});

// Upload file to AWS S3
export const uploadToS3 = async (file: File | Blob, key: string, contentType: string): Promise<string> => {
  try {
    const command = new PutObjectCommand({
      Bucket: STORAGE_CONFIG.AWS_S3.BUCKET,
      Key: key,
      Body: file,
      ContentType: contentType,
      ACL: 'public-read',
    });

    await s3Client.send(command);
    return https://.s3..amazonaws.com/;
  } catch (error) {
    console.error('Error uploading to S3:', error);
    throw error;
  }
};

// Get file from AWS S3
export const getFromS3 = async (key: string): Promise<string> => {
  try {
    const command = new GetObjectCommand({
      Bucket: STORAGE_CONFIG.AWS_S3.BUCKET,
      Key: key,
    });

    const response = await s3Client.send(command);
    return https://.s3..amazonaws.com/;
  } catch (error) {
    console.error('Error getting from S3:', error);
    throw error;
  }
};

// Upload file to Buddy CDN
export const uploadToBuddyCDN = async (file: File | Blob, key: string): Promise<string> => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('key', key);

    const response = await axios.post(${STORAGE_CONFIG.BUDDY_CDN.BASE_URL}/upload, formData, {
      headers: {
        'Authorization': Bearer ,
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data.url;
  } catch (error) {
    console.error('Error uploading to Buddy CDN:', error);
    throw error;
  }
};

// Upload with fallback logic (try S3 first, then Buddy CDN)
export const uploadWithFallback = async (
  file: File | Blob, 
  key: string, 
  contentType: string
): Promise<{ url: string; provider: 's3' | 'buddy' }> => {
  try {
    // Try S3 first
    const s3Url = await uploadToS3(file, key, contentType);
    return { url: s3Url, provider: 's3' };
  } catch (s3Error) {
    console.warn('S3 upload failed, trying Buddy CDN:', s3Error);
    
    try {
      // Fallback to Buddy CDN
      const buddyUrl = await uploadToBuddyCDN(file, key);
      return { url: buddyUrl, provider: 'buddy' };
    } catch (buddyError) {
      console.error('Both S3 and Buddy CDN uploads failed:', buddyError);
      throw new Error('Failed to upload file to any storage provider');
    }
  }
};

// Generate unique key for file
export const generateFileKey = (userId: string, fileType: 'video' | 'image', extension: string): string => {
  const timestamp = Date.now();
  const randomId = Math.random().toString(36).substring(2, 15);
  return ${fileType}//_.;
};

// Get video thumbnail (placeholder - would need actual implementation)
export const generateVideoThumbnail = async (videoUrl: string): Promise<string> => {
  // This would typically involve server-side processing
  // For now, return a placeholder
  return 'https://via.placeholder.com/300x400/FF6B6B/FFFFFF?text=Video+Thumbnail';
};

// Validate file before upload
export const validateFile = (file: File, maxSize: number, allowedTypes: string[]): { valid: boolean; error?: string } => {
  if (file.size > maxSize) {
    return { valid: false, error: 'File size exceeds maximum allowed size' };
  }

  const fileExtension = file.name.split('.').pop()?.toLowerCase();
  if (!fileExtension || !allowedTypes.includes(fileExtension)) {
    return { valid: false, error: 'File type not supported' };
  }

  return { valid: true };
};
