import client from './client';

const resource = '/videos';

export const getVideos = () => client.get(resource);

export const getVideoById = (id) => client.get(`${resource}/${id}`);

export const addVideo = (videoData) => client.post(resource, videoData);

export const updateVideo = (id, videoData) => client.put(`${resource}/${id}`, videoData);

export const deleteVideo = (id) => client.delete(`${resource}/${id}`);