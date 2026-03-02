const user = {
  email: "admin@gmail.com",
  password: "123456",
};

export const loginUser = (req, res) => {
  const { email, password } = req.body;

  if (email === user.email && password === user.password) {
    return res.json({
      success: true,
      message: "Login Successful",
    });
  }

  res.status(401).json({
    success: false,
    message: "Invalid Credentials",
  });
};
