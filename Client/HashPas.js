import bcrypt from "bcryptjs";

const plain = "Password123";

bcrypt.hash(plain, 10).then((hash) => {
  console.log("HASH:", hash);
});
