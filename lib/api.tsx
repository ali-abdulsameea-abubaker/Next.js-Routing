// StAuth10222: I Ali Abubaker, 000857347 certify that this material is my original work. 
// No other person's work has been used without due acknowledgement. 
// I have not made my work available to anyone else.

const API_BASE = 'http://localhost:4000'

/**
 * Get every medication from the API.
 * Returns an array of drugs.
 */
export async function fetchAllDrugs() {
  const res = await fetch(`${API_BASE}/drugs`, { next: { revalidate: 60 } })
  if (!res.ok) throw new Error('Failed to fetch drugs')
  return res.json()
}

/**
 * Fetch a single medication from the API using its ID.  returns the drug object, or null in the event that it cannot be located.
*/
export async function fetchDrugById(id: string) {
  const res = await fetch(`${API_BASE}/drugs/${id}`, { next: { revalidate: 60 } })
  if (!res.ok) {
    if (res.status === 404) return null
    throw new Error('Failed to fetch drug')
  }
  return res.json()
}
