// File reading utilities

export const readTextFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (event) => {
      resolve(event.target.result);
    };
    
    reader.onerror = (error) => {
      reject(new Error('Failed to read file'));
    };
    
    reader.readAsText(file);
  });
};

export const validateFile = (file) => {
  const allowedTypes = ['text/plain', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
  const maxSize = 10 * 1024 * 1024; // 10MB
  
  if (!allowedTypes.includes(file.type) && !file.name.endsWith('.txt')) {
    throw new Error('Please upload a .txt file');
  }
  
  if (file.size > maxSize) {
    throw new Error('File size must be less than 10MB');
  }
  
  return true;
};

export const handleFileUpload = async (file) => {
  try {
    validateFile(file);
    const content = await readTextFile(file);
    return content;
  } catch (error) {
    throw error;
  }
};