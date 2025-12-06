// StAuth10222: I Ali Abubaker, 000857347 certify that this material is my original work. 
// No other person's work has been used without due acknowledgement. 
// I have not made my work available to anyone else.

import Link from 'next/link';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

/**
 * Get every medication from the JSON server.
 * gives back a list of medications.  used on the admin page.
 */
async function fetchAllDrugs() {
  const res = await fetch('http://localhost:4000/drugs', {
    cache: 'no-store'
  });
  if (!res.ok) throw new Error('Failed to fetch drugs');
  return res.json();
}

/**
 * Delete a drug by ID.
 * Refresh the admin page and return after deletion.
 */
async function deleteDrug(formData: FormData) {
  'use server';

  const id = formData.get('id') as string;

  try {
    const response = await fetch(`http://localhost:4000/drugs/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error('Failed to delete drug');
    }
  } catch (error) {
    console.error('Error deleting drug:', error);
    return;
  }

  revalidatePath('/admin');
  revalidatePath(`/drugs/${id}`);
  redirect('/admin');
}

export default async function AdminPage() {
  let drugs = [];

  try {
    drugs = await fetchAllDrugs();
  } catch (error) {
    return (
      <div className="card">
        <h2>Error</h2>
        <p>Could not load data. Make sure JSON Server is running.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="admin-header">
        <h2>Admin Panel</h2>
        <Link href="/admin/create" className="btn btn-primary">
          Create New
        </Link>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Drug Company</th>
            <th>Drug Name</th>
            <th>FDA NDC Code</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {drugs.map((drug: any) => (
            <tr key={drug.id}>
              <td>{drug.id}</td>
              <td>{drug.drug_company}</td>
              <td>{drug.drug_name}</td>
              <td>{drug.fda_ndc_code}</td>

              <td className="actions">
                <Link href={`/admin/edit/${drug.id}`} className="link">
                  Edit
                </Link>

                <form action={deleteDrug} style={{ display: 'inline' }}>
                  <input type="hidden" name="id" value={drug.id} />
                  <button type="submit" className="btn btn-danger">
                    Delete
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
