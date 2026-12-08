import { getOpenLibraryShelf, OpenLibraryError } from '../../../shared/openLibrary.js'

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET')
    return response.status(405).json({ error: 'Method not allowed.' })
  }

  const { username, shelf } = request.query
  if (typeof username !== 'string' || typeof shelf !== 'string') {
    return response.status(400).json({ error: 'Username and shelf are required.' })
  }

  try {
    const books = await getOpenLibraryShelf(username, shelf)
    return response.status(200).json(books)
  } catch (error) {
    const statusCode = error instanceof OpenLibraryError ? error.statusCode : 502
    const message = error instanceof Error ? error.message : 'Open Library request failed.'
    console.error('Open Library request failed:', error)
    return response.status(statusCode).json({ error: message })
  }
}
