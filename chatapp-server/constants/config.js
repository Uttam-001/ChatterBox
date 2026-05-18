const corsOptions = {
  origin: [
    'https://finalproject-main-frontend1.onrender.com', // Existing frontend URL
    'https://babblebee-frontend.onrender.com', // Added Babblebee frontend URL
    'http://localhost:3000', // Local development URL
    'http://localhost:5173', // Common Vite dev server port
    'http://localhost:5174'  // Alternative dev port
  ],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
};
const CHATTU_TOKEN = "chattu-token";
export { corsOptions, CHATTU_TOKEN };
