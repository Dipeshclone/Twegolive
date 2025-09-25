// Database utilities for MongoDB operations
import { MongoClient, Db, Collection } from 'mongodb';

const MONGODB_URI = process.env.EXPO_PUBLIC_MONGODB_URI || 'mongodb://localhost:27017/twegolive';
const DB_NAME = 'twegolive';

let client: MongoClient;
let db: Db;

export const connectToDatabase = async (): Promise<Db> => {
  if (db) {
    return db;
  }

  try {
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db(DB_NAME);
    console.log('Connected to MongoDB');
    return db;
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    throw error;
  }
};

export const getCollection = async (collectionName: string): Promise<Collection> => {
  const database = await connectToDatabase();
  return database.collection(collectionName);
};

// User operations
export const createUser = async (userData: any) => {
  const users = await getCollection('users');
  const result = await users.insertOne({
    ...userData,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return result;
};

export const findUserByEmail = async (email: string) => {
  const users = await getCollection('users');
  return await users.findOne({ email });
};

export const findUserById = async (id: string) => {
  const users = await getCollection('users');
  return await users.findOne({ _id: id });
};

// Reels operations
export const createReel = async (reelData: any) => {
  const reels = await getCollection('reels');
  const result = await reels.insertOne({
    ...reelData,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return result;
};

export const getReels = async (page: number = 1, limit: number = 10) => {
  const reels = await getCollection('reels');
  const skip = (page - 1) * limit;
  
  const [reelsList, totalCount] = await Promise.all([
    reels.find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray(),
    reels.countDocuments({})
  ]);

  return {
    reels: reelsList,
    hasMore: skip + limit < totalCount,
    page,
    totalCount,
  };
};

export const getReelById = async (id: string) => {
  const reels = await getCollection('reels');
  return await reels.findOne({ _id: id });
};

export const updateReelLikes = async (reelId: string, userId: string, isLiked: boolean) => {
  const reels = await getCollection('reels');
  
  if (isLiked) {
    await reels.updateOne(
      { _id: reelId },
      { 
        '': { likes: 1 },
        '': { likedBy: userId }
      }
    );
  } else {
    await reels.updateOne(
      { _id: reelId },
      { 
        '': { likes: -1 },
        '': { likedBy: userId }
      }
    );
  }
  
  const updatedReel = await reels.findOne({ _id: reelId });
  return updatedReel;
};

// Posts operations
export const createPost = async (postData: any) => {
  const posts = await getCollection('posts');
  const result = await posts.insertOne({
    ...postData,
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  return result;
};

export const getPosts = async (page: number = 1, limit: number = 10) => {
  const posts = await getCollection('posts');
  const skip = (page - 1) * limit;
  
  const [postsList, totalCount] = await Promise.all([
    posts.find({})
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray(),
    posts.countDocuments({})
  ]);

  return {
    posts: postsList,
    hasMore: skip + limit < totalCount,
    page,
    totalCount,
  };
};

export const closeConnection = async () => {
  if (client) {
    await client.close();
  }
};
