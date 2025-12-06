/**
 * StAuth10222: I Ali Abubaker, 000857347 certify that this material is my
 * original work. No other person's work has been used without due acknowledgement.
 * I have not made my work available to anyone else.
 *
 * An existing drug record can be edited on this site.  It uses its ID to access the drug's *data from the JSON service API, shows a form with the drug's current *values, and modifies the drug via a PATCH request via a Next.js * service action.
 *
 * Features:
 * Get a single medication using its ID (JSON Server: /drugs/:id)
 * A pre-filled form to update medication information
 * A PATCH request to update medication data   
 * Error handling for drug records that are unavailable or missing
 * Revalidation of the /admin and /drugs/:id paths   
 * After updating, return to the admin dashboard.
 */

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import Link from 'next/link';

async function fetchDrugById(id: string) {
  const res = await fetch(`http://localhost:4000/drugs/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error('Failed to fetch drug');
  }

  return res.json();
}

async function updateDrug(formData: FormData) {
  'use server';

  const id = formData.get('id') as string;
  const drug_company = formData.get('drug_company') as string;
  const drug_name = formData.get('drug_name') as string;
  const fda_ndc_code = formData.get('fda_ndc_code') as string;

  try {
    const response = await fetch(`http://localhost:4000/drugs/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        drug_company,
        drug_name,
        fda_ndc_code,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to update drug');
    }
  } catch (error) {
    console.error('Error updating drug:', error);
    return;
  }

  
  revalidatePath('/admin');
  revalidatePath(`/drugs/${id}`);
  redirect('/admin');
}

interface Props {
  params: { drugid: string };
}

export default async function EditDrugPage({ params }: Props) {
  const drug = await fetchDrugById(params.drugid);

  if (!drug) {
    return (
      <div className="card">
        <h2>Drug Not Found</h2>
        <p>
          The drug with ID <strong>{params.drugid}</strong> does not exist and
          cannot be edited.
        </p>
        <Link href="/admin" className="link">
          Back to Admin
        </Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Edit Drug</h2>

      <form action={updateDrug} className="form">
        {/* Hidden ID field */}
        <input type="hidden" name="id" value={drug.id} />

        <div className="form-group">
          <label htmlFor="drug_company">Drug Company:</label>
          <input
            type="text"
            id="drug_company"
            name="drug_company"
            defaultValue={drug.drug_company}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="drug_name">Drug Name:</label>
          <input
            type="text"
            id="drug_name"
            name="drug_name"
            defaultValue={drug.drug_name}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="fda_ndc_code">FDA NDC Code:</label>
          <input
            type="text"
            id="fda_ndc_code"
            name="fda_ndc_code"
            defaultValue={drug.fda_ndc_code}
            required
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Update Drug
          </button>

          <Link href="/admin" className="btn" style={{ marginLeft: '10px' }}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
