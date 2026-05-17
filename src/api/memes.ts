export const getAllMemes = async () => {
  const response = await fetch("/api/imgflip/get_memes");
  return response.json();
};
