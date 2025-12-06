// StAuth10222: I Ali Abubaker, 000857347 certify that this material is my original work. 
// No other person's work has been used without due acknowledgement. 
// I have not made my work available to anyone else.

import Link from 'next/link';

export const revalidate = 60;

// Get every medication from the JSON server
async function fetchAllDrugs() {
  const response = await fetch('http://localhost:4000/drugs', {
    next: { revalidate: 60 }
  });

  if (!response.ok) {
    throw new Error('Failed to fetch drugs');
  }

  return response.json();
}

export default async function DrugsPage() {
  let drugs = [];

  try {
    drugs = await fetchAllDrugs();
  } catch (err) {
    return (
      <div className="card">
        <h2>Error</h2>
        <p>Could not load drugs. Make sure JSON Server is running on port 4000.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>All Drugs</h2>
      <p className="note">This page refreshes every 60 seconds.</p>

      <table className="table">
        <thead>
          <tr>
            <th>Drug Company</th>
            <th>Drug Name</th>
            <th>Details</th>
          </tr>
        </thead>

        <tbody>
          {drugs.map((drug: any) => (
            <tr key={drug.id}>
              <td>{drug.drug_company}</td>
              <td>{drug.drug_name}</td>
              <td>
                <Link href={`/drugs/${drug.id}`} className="link">
                  more
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
