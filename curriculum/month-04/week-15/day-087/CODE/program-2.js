const fd = new FormData();
fd.append('title', 'Assignment 1');
// fd.append('file', fileInput.files[0]);
console.log('FormData keys:', [...fd.keys()]);
