import bcrypt from 'bcrypt';

const password = "AdminPassword123"; // The password you want to use
bcrypt.hash(password, 10).then(hash => {
    console.log("Your Hashed Password:", hash);
    // Copy this output into your users.json file
});