export default defineEventHandler((event) => {
  // event.context.params.slug to get the route segment: 'bar/baz'
  // endpoint : http://localhost:3000/api/books/1/2/3
  //http://localhost:3000/api/books/1/2
//   [
//   "...",
//   {
//     "slug": "1/2/3"
//   }
// ]
  return [
    '...',
    event.context.params
  ];

})