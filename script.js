// const movies = [
//     {name: 'avatar 3d ', year:2008, rating:9},
//     {name: 'titanik ', year:1997, rating:7},
//     {name: 'forsaj9', year:2020, rating:4},
//     {name: 'avengers', year:2012, rating:6},
// ]


// const names = ['ibo', ' muza', 'aziz', 'sabir'];
// const sortNames = names.sort();
// console.log(sortNames)

//sort........................................................................................................


// const numbers = [1, 5, 2, 22, 0 ,9, 3];
// const sortNumbers = numbers.sort((a,b) =>{
//     return a-b
// })
// console.log(sortNumbers)




// const sortNumbers = movies.sort((a, b) =>{
//     return a.rating - b.rating
// })
// console.log(sortNumbers)

// const numbers = [1, 2, 4, 5]
// const sum = numbers.reduce((acc, num) => acc, + num, 0)
// console.log(sum)


// const words = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
// const wordCount = words.reduce((acc,word) => {
//     acc[word] = (acc[word] || 0) +1;
//     return acc;

// }, {})
// console.log(wordCount)




const students = [
  { name: "Ali", score: 85 },
  { name: "Vali", score: 65 },
  { name: "Hasan", score: 92 },
  { name: "Husan", score: 78 },
  { name: "Dilshod", score: 55 },
];

const otganStudents = students.filter(
  student => student.score >= 50
);
console.log(otganStudents);

const upperCaseStudents = otganStudents.map(student => ({                       //...student obyekt ichidagi barcha xususiyatlarni nusxalab oladi.
  ...student,
  name: student.name.toUpperCase()
}));
console.log(upperCaseStudents);

const Students = upperCaseStudents.sort(  (a, b) => {
        return b.score - a.score
}
);
console.log(Students);

const jamiBall = Students.reduce(
  (sum, student) => sum + student.score,
  0
);
console.log(jamiBall);


