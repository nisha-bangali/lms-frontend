const users = [
  {
    "_id": { "$oid": "64f1a0b6c1a1e5a1d1a11111" },
    "name": "john doe",
    "email": "john@example.com",
    "password": "$2b$10$hashedpassword",  
    "role": "student",
    "bio": "Passionate learner exploring web development.",
    "avatarUrl": "https://i.pravatar.cc/150?img=1",
    "enrolledCourses": [],
    "createdAt": { "$date": "2023-09-01T10:00:00Z" },
    "updatedAt": { "$date": "2023-09-01T10:00:00Z" }
  },
  {
    "_id": { "$oid": "64f1a0b6c1a1e5a1d1a12222" },
    "name": "jane smith",
    "email": "jane@example.com",
    "password": "$2b$10$hashedpassword",
    "role": "instructor",
    "bio": "Full Stack Developer and Instructor.",
    "avatarUrl": "https://i.pravatar.cc/150?img=2",
    "enrolledCourses": [],
    "createdAt": { "$date": "2023-09-01T11:00:00Z" },
    "updatedAt": { "$date": "2023-09-01T11:00:00Z" }
  },
  {
    "_id": { "$oid": "64f1a0b6c1a1e5a1d1a13333" },
    "name": "admin user",
    "email": "admin@example.com",
    "password": "$2b$10$hashedpassword",
    "role": "admin",
    "bio": "Admin managing the LMS system.",
    "avatarUrl": "https://i.pravatar.cc/150?img=3",
    "enrolledCourses": [],
    "createdAt": { "$date": "2023-09-01T12:00:00Z" },
    "updatedAt": { "$date": "2023-09-01T12:00:00Z" }
  }
]

 export default users;