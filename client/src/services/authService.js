export const loginUser = async (email, password) => {
  if (!email || !password) {
    throw new Error("Email and password are required");
  }

  const user = {
    id: 1,
    email: email,
    name: email.split("@")[0],
  };

  return user;
};

export const registerUser = async (name, email, password) => {
  if (!name || !email || !password) {
    throw new Error("All fields are required");
  }

  const user = {
    id: 1,
    name: name,
    email: email,
  };

  return user;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};
