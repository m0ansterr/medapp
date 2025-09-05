export const uploadFile = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);


    const response = await fetch('https://fileupload-api.gror5288.workers.dev/api/upload', {
      method: 'POST',
      headers: {
        'X-API-Key': 'Bae_wafa'
      },
      body: formData
    });

    if (!response.ok) {
      throw new Error('Upload failed');
    }

    const data = await response.json();
    return { success: true, url: data.url };
  } catch (error) {
    console.error('File upload error:', error);
    return { success: false, error: error.message };
  }
};

export const uploadMultipleFiles = async (files) => {
  const uploadPromises = Array.from(files).map(file => uploadFile(file));
  const results = await Promise.all(uploadPromises);
  
  const successfulUploads = results.filter(result => result.success);
  const failedUploads = results.filter(result => !result.success);
  
  return {
    success: failedUploads.length === 0,
    urls: successfulUploads.map(result => result.url),
    errors: failedUploads.map(result => result.error)
  };
};