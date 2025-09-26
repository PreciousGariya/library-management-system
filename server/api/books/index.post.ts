export default defineEventHandler((event) => {
  // handle POST requests for the `api/foo` endpoint


  return {
    message: 'Books Created Successfully',
    data: [
      { id: 1, title: 'Book 1' },
    ]
  }
})