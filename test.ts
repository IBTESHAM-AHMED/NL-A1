import { formatCoordinate, multiplyValue, processInput, concatenateArrays, Course, getPopularCourses, pluckValues, Manager, validateAgeAsync } from "./solutions";

// console.log(multiplyValue(10)); //20
// console.log(multiplyValue(10, 5)); //50
// console.log(multiplyValue(7, 0)); //0


// console.log(processInput("  TypeScript  ")); // typescript
// console.log(processInput(7)); // 70
// console.log(processInput(true)); // Active
// console.log(processInput(false)); //Inactive


// console.log(formatCoordinate([23.81, 90.41, "Dhaka"])); //Location: Dhaka (23.81, 90.41)
// console.log(formatCoordinate([22.35, 91.78, "Chittagong"])); //Location: Chittagong (22.35, 91.78)

// concatenateArrays(["a", "b"], ["c", "d"]);
// concatenateArrays([1, 2], [3, 4], [5]);


// const courses : Course[] = [
//   { title: "TypeScript Mastery", students: 120, isPublished: true },
//   { title: "Draft Course", students: 200, isPublished: false },
//   { title: "Basic HTML", students: 45, isPublished: true },
//   { title: "Next.js Pro", students: 85, isPublished: true }
// ];


// console.log(getPopularCourses(courses, 80));

// [
//   { title: 'TypeScript Mastery', students: 12, isPublished: true },
//   { title: 'Next.js Pro', students: 85, isPublished: true }
// ]


// const users = [
//   { id: 1, name: "Rakib", role: "Admin" },
//   { id: 2, name: "Sadia", role: "Editor" },
//   { id: 3, name: "Tariq", role: "Subscriber" }
// ];

// console.log(pluckValues(users, "name"));
// console.log(pluckValues(users, "id"));



// const manager = new Manager("Alice", 50000, "Engineering");
// console.log(manager.getDetails());
// console.log(manager.getRoleInfo());

// // Employee: Alice, Base Salary: 50000
// // Manager of Engineering: Alice
async function main() {

  try {
    console.log(await validateAgeAsync(20));
    console.log(await validateAgeAsync(15));
    
  } catch (error) {
    console.log((error as Error).message);
  }

}
main();
