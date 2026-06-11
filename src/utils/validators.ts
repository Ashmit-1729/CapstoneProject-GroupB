export const REGEX = {
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/,
  LETTERS_ONLY: /^[a-zA-Z]+$/,
  EMAIL: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, 
  PREFIX: /^\+\d{1,4}$/,
  PHONE: /^\d{7,15}$/, 
  PASSWORD: /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
  PINCODE: /^\d{5,10}$/ 
};

export const validateUsernameField = (username?: string) => {
  if (!username) return "Please input your username!";
  if (username.length < 3 || username.length > 50) return "Username must be between 3 and 50 characters";
  if (!REGEX.ALPHANUMERIC.test(username)) return "Username must be alphanumeric";
  return null;
};

export const validateName = (name?: string, label = "Name") => {
  if (!name?.trim()) return `Please input your ${label}!`;
  if (!REGEX.LETTERS_ONLY.test(name.trim())) return `${label} must contain only letters`;
  return null;
};

export const validateEmailField = (email?: string) => {
  if (!email?.trim()) return "Please input your email!";
  if (!REGEX.EMAIL.test(email)) return "Invalid email address";
  return null;
};

export const validatePhoneField = (phone?: string) => {
  if (!phone?.trim()) return "Please input your phone number!";
  if (!REGEX.PHONE.test(phone)) return "Phone number must be between 7 and 15 digits";
  return null;
};

export const validatePasswordField = (password?: string, strict = true) => {
  if (!password) return "Please input your password!";
  if (strict && password.length < 8) return "Password must be at least 8 characters";
  if (!REGEX.PASSWORD.test(password)) return "Password must contain an uppercase letter, a number, and a special character";
  return null;
};

export const validateConfirmPasswordField = (confirmPassword?: string, originalPassword?: string) => {
  if (!confirmPassword) return "Please confirm your password!";
  if (confirmPassword !== originalPassword) return "Passwords do not match!";
  return null;
};

export const validateAge13 = (dobValue: any) => {
  if (!dobValue) return "Please input your date of birth!";
  const today = new Date();
  const thirteenYearsAgo = new Date(today.getFullYear() - 13, today.getMonth(), today.getDate());
  
  const dobDate = dobValue.toDate ? dobValue.toDate() : new Date(dobValue);
  if (dobDate > thirteenYearsAgo) return "You must be at least 13 years old.";
  return null;
};