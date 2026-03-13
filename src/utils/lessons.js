const lessons = [
  {
    "_id": { "$oid": "64f1a2d6c1a1e5a1d1a15555" },
    "title": "Introduction to HTML",
    "course": { "$oid": "64f1a1c6c1a1e5a1d1a14444" },
    "content": "Basics of HTML, structure of a webpage, tags and attributes.",
    "videoUrl": "https://example.com/videos/html-intro.mp4",
    "duration": 600,
    "order": 1,
    "createdAt": { "$date": "2023-09-02T10:00:00Z" },
    "updatedAt": { "$date": "2023-09-02T10:00:00Z" }
  },
  {
    "_id": { "$oid": "64f1a2d6c1a1e5a1d1a16666" },
    "title": "CSS Basics",
    "course": { "$oid": "64f1a1c6c1a1e5a1d1a14444" },
    "content": "Learn how to style web pages with CSS.",
    "videoUrl": "https://example.com/videos/css-basics.mp4",
    "duration": 750,
    "order": 2,
    "createdAt": { "$date": "2023-09-02T11:00:00Z" },
    "updatedAt": { "$date": "2023-09-02T11:00:00Z" }
  },
  {
    "_id": { "$oid": "64f1a2d6c1a1e5a1d1a17777" },
    "title": "JavaScript Fundamentals",
    "course": { "$oid": "64f1a1c6c1a1e5a1d1a14444" },
    "content": "Variables, functions, and DOM manipulation.",
    "videoUrl": "https://example.com/videos/js-fundamentals.mp4",
    "duration": 1200,
    "order": 3,
    "createdAt": { "$date": "2023-09-02T12:00:00Z" },
    "updatedAt": { "$date": "2023-09-02T12:00:00Z" }
  }
]
export default lessons 