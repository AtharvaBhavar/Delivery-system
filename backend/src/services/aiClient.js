import axios from 'axios';
import { env } from '../config/env.js';

export async function predictWindows(payload) {
  const { data } = await axios.post(`${env.aiServiceUrl}/predict/windows`, payload);
  return data;
}

export async function optimizeDispatch(payload) {
  const { data } = await axios.post(`${env.aiServiceUrl}/optimize/vrptw`, payload);
  return data;
}
