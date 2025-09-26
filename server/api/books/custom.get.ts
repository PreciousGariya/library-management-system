export default defineEventHandler((event) => {
  // handle GET requests for the `api/custom` endpoint

  return {
    message: 'Books Custom Fechced Successfully',
    data: [
      { id: 1, title: 'Book 1' },
    ]
  }
})