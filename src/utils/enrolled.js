const enrolledCourses = [
  {
    "_id": { "$oid": "64f1a3e6c1a1e5a1d1a18888" },
    "user": { 
      "$oid": "64f1a0b6c1a1e5a1d1a11111",
      "name": "john doe",
      "email": "john@example.com"
    },
    "course": { 
      "$oid": "64f1a1c6c1a1e5a1d1a14444",
      "title": "Full Stack Web Development",
     "description": "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB.",
     "category": "Web Development",
    "coverImage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqfEkt5JZ1TA6PCPcclq19wQQ-ZR-dQQSW8g&s",

   },
    "enrolledAt": { "$date": "2023-09-03T09:00:00Z" },
    "progress": 30,
    "completedLessons": [{ "$oid": "64f1a2d6c1a1e5a1d1a15555" }],
    "status": "enrolled",
    "createdAt": { "$date": "2023-09-03T09:00:00Z" },
    "updatedAt": { "$date": "2023-09-03T09:00:00Z" }
  }
]
export default enrolledCourses