const delay = (ms) => new Promise((resolve) => setTimeout(() => resolve(`Done in ${ms}ms`), ms));
delay(50).then((msg) => console.log(msg));
