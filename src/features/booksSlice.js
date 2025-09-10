import { createSlice } from '@reduxjs/toolkit'

const initialState = [
  { id: 1, title: 'React Programming', author: 'IViettech', year: 2023 },
  { id: 2, title: 'The Road to Learn React', author: 'IViettech', year: 2023 },
]

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    addBook: (state, action) => {
      state.push({ id: Date.now(), ...action.payload })
    },
    deleteBook: (state, action) => {
      return state.filter((b) => b.id !== action.payload)
    },
    editBook: (state, action) => {
      const { id, title, author, year } = action.payload
      const book = state.find((b) => b.id === id)
      if (book) {
        book.title = title
        book.author = author
        book.year = year
      }
    },
  },
})

export const { addBook, deleteBook, editBook } = booksSlice.actions
export default booksSlice.reducer
