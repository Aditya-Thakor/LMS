import { courses } from "./courses";

const list = [
  {
    name: "Web Development",
    icon: "fa-solid fa-code",
  },
  {
    name: "Programming",
    icon: "fa-solid fa-laptop-code",
  },
  {
    name: "Design",
    icon: "fa-solid fa-palette",
  },
  {
    name: "Marketing",
    icon: "fa-solid fa-bullhorn",
  },
];

export const categories = list.map((category) => {
  const total = courses.filter((course) => course.category === category.name).length;
  return { ...category, count: `${total} ${total === 1 ? "Course" : "Courses"}` };
});
