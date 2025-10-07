//1. Browser Cache (Most Common)

//Fix Options:

//Add cache-busting query parameter:

<img src={`/uploads/user123.jpg?ts=${Date.now()}`} />



//or use a version token from backend:

<img src={`${user.profilePhoto}?v=${user.photoVersion}`} />

//2. State Not Updating
const handleUpload = async () => {
  const res = await uploadImage(file);
  setUser(prev => ({ ...prev, profilePhoto: res.url }));
};

//Backend Side Issues
 // Missing or Wrong Cache-Control Headers
 Cache-Control: public, max-age=31536000

// ✅ Fix:
//Set headers appropriately for user-uploaded content:
res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
