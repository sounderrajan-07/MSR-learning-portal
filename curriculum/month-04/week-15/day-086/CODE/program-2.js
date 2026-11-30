const getErrMsg = (err) => err?.response?.data?.message || err?.message || 'Request failed';
console.log(getErrMsg({ response: { data: { message: 'Token expired' } } }));
