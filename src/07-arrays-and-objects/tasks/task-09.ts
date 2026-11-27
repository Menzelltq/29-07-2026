/**
 * A social media platform stores posts.
 * Tasks:
 * 1. Find post that containing "typescript"!
 * 2. Find post that containing "nestjs"!
 * 3. Find the post with highest number of likes!
 * 4. Calculate the total of likes!
 */

const posts = [
  {
    author: "Andi",
    content: "Learning TypeScript #typescript #programming",
    hashtags: ["typescript", "programming"],
    likes: 120,
  },
  {
    author: "Budi",
    content: "My first NestJS project #nestjs #typescript",
    hashtags: ["nestjs", "typescript"],
    likes: 250,
  },
  {
    author: "Citra",
    content: "Frontend development #nextjs #react",
    hashtags: ["nextjs", "react"],
    likes: 180,
  },
  {
    author: "Deni",
    content: "Backend with NestJS #nestjs #backend",
    hashtags: ["nestjs", "backend"],
    likes: 300,
  },
];

const typescriptPosts = posts.filter((post) =>
  post.hashtags.includes("typescript"),
);
const nestjsPosts = posts.filter((post) => post.hashtags.includes("nestjs"));
const mostLikedPost = posts.reduce((mostLiked, post) =>
  post.likes > mostLiked.likes ? post : mostLiked,
);
const totalLikes = posts.reduce((total, post) => total + post.likes, 0);

console.log("Posts with #typescript:", typescriptPosts);
console.log("Posts with #nestjs:", nestjsPosts);
console.log("Most-liked post:", mostLikedPost);
console.log("Total likes:", totalLikes);
