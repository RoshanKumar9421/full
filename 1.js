//step2:-

//Configure backend to respond instantly to OPTIONS.

//Cache preflight responses:

res.setHeader('Access-Control-Max-Age', 86400); // cache 24 hrs

//step 7:-

const start = Date.now();
// ... your logic
console.log(`Route /users took ${Date.now() - start}ms`);

