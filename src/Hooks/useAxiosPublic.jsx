import axios from "axios";

const axiosPublic = axios.create({
  baseURL: "https://khabar-kuri-server-updated-version.vercel.app",
});
const useAxiosPublic = () => {
  return axiosPublic;
};

export default useAxiosPublic;
