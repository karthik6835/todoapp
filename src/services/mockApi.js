import { mockAssets, mockDashboard, mockInventory, mockProfile, mockTickets } from '../data/mockData';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const getDashboardData = async () => {
  await wait(250);
  return mockDashboard;
};

export const getAssetsData = async () => {
  await wait(250);
  return mockAssets;
};

export const getInventoryData = async () => {
  await wait(250);
  return mockInventory;
};

export const getTicketsData = async () => {
  await wait(250);
  return mockTickets;
};

export const getProfileData = async () => {
  await wait(200);
  return mockProfile;
};

export const createAsset = async (asset) => {
  await wait(200);
  return asset;
};

export const updateAsset = async (asset) => {
  await wait(200);
  return asset;
};

export const createTicket = async (ticket) => {
  await wait(200);
  return ticket;
};

export const saveProfile = async (profile) => {
  await wait(200);
  return profile;
};
