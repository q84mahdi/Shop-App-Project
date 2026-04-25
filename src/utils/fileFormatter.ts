const getFilename = (url: string) => {
  return url.split("/").pop() ?? "";
};

export const imageUrlToFile = async (imgUrl: string) => {
  const response = await fetch(imgUrl);
  const blob = await response.blob();
  const file = new File([blob], getFilename(imgUrl), {
    type: blob.type,
  });

  return file;
};
