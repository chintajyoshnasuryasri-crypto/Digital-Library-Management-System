export const fetchBooks = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 1,
          title: "React Basics",
          author: "John Doe",
          category: "Programming",
          image: "https://picsum.photos/300/400?1",
          description: "Learn React from scratch."
        },
        {
          id: 2,
          title: "JavaScript Mastery",
          author: "David Smith",
          category: "Programming",
          image: "https://picsum.photos/300/400?2",
          description: "Advanced JS concepts."
        },
        {
          id: 3,
          title: "Data Science Guide",
          author: "Sarah Lee",
          category: "Data Science",
          image: "https://picsum.photos/300/400?3",
          description: "Introduction to Data Science."
        },
        {
  id: 4,
  title: "Python for Beginners",
  author: "Mark Wilson",
  category: "Programming",
  image: "https://picsum.photos/300/400?4",
  description: "Learn Python basics."
},
{
  id: 5,
  title: "Machine Learning Essentials",
  author: "Andrew Clark",
  category: "Data Science",
  image: "https://picsum.photos/300/400?5",
  description: "Introduction to Machine Learning."
},
{
  id: 6,
  title: "Database Systems",
  author: "Robert Brown",
  category: "Programming",
  image: "https://picsum.photos/300/400?6",
  description: "Learn SQL and database concepts."
}

      ]);
    }, 2000);
  });
};