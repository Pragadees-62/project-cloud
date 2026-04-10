// Service configuration - URLs can be overridden via environment variables
const services = [
  {
    name: "Google",
    url: process.env.SERVICE_GOOGLE || "https://www.google.com",
  },
  {
    name: "GitHub",
    url: process.env.SERVICE_GITHUB || "https://www.github.com",
  },
  {
    name: "JSONPlaceholder",
    url: process.env.SERVICE_JSONPLACEHOLDER || "https://jsonplaceholder.typicode.com/posts/1",
  },
  {
    name: "OpenAI",
    url: process.env.SERVICE_OPENAI || "https://www.openai.com",
  },
  {
    name: "AWS",
    url: process.env.SERVICE_AWS || "https://aws.amazon.com",
  },
];

module.exports = { services };
