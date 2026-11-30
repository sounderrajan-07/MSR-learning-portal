const maskUri = (uri) => uri.replace(/:\/\/([^:]+):([^@]+)@/, '://$1:****@');
console.log(maskUri('postgresql://admin:secret123@host/db'));
