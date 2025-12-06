// StAuth10222: I Ali Abubaker, 000857347 certify that this material is my original work. 
// No other person's work has been used without due acknowledgement. 
// I have not made my work available to anyone else.

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

/**
 * Server Action: createDrug
 * -------------------------
 * The creation of a new drug record is handled by this function. After extracting all necessary fields from FormData obtained from a POST request, it transmits the data to the JSON Server API operating on localhost:4000.
 * To make sure that cached data is updated, it revalidates the pertinent paths after the medication has been successfully created. Lastly, it takes the user back to the admin page.
 * @param formData - FormData containing id, drug_company, drug_name, fda_ndc_code
 */
async function createDrug(formData: FormData) {
  'use server';
  
  const id = formData.get('id') as string;
  const drug_company = formData.get('drug_company') as string;
  const drug_name = formData.get('drug_name') as string;
  const fda_ndc_code = formData.get('fda_ndc_code') as string;

  const newDrug = {
    id,
    drug_company,
    drug_name,
    fda_ndc_code,
  };

  try {
    const response = await fetch('http://localhost:4000/drugs', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newDrug),
    });

    if (!response.ok) {
      throw new Error('Failed to create drug');
    }
  } catch (error) {
    console.error('Error creating drug:', error);
    return;
  }
  revalidatePath('/admin');
  revalidatePath(`/drugs/${id}`);
  redirect('/admin');
}

/**
 * CreateDrugPage Component
 * ------------------------
  * The "Create New Drug" form that administrators utilize is rendered by this component.  It gathers the FDA NDC code, drug name, firm name, and drug ID.
  *  The form automatically initiates the createDrug() server action upon submission.
 */
export default function CreateDrugPage() {
  return (
    <div className="card">
      <h2>Create New Drug</h2>
      
      <form action={createDrug} className="form">
        
        <div className="form-group">
          <label htmlFor="id">ID:</label>
          <input type="text" id="id" name="id" required />
        </div>

        <div className="form-group">
          <label htmlFor="drug_company">Drug Company:</label>
          <input type="text" id="drug_company" name="drug_company" required />
        </div>

        <div className="form-group">
          <label htmlFor="drug_name">Drug Name:</label>
          <input type="text" id="drug_name" name="drug_name" required />
        </div>

        <div className="form-group">
          <label htmlFor="fda_ndc_code">FDA NDC Code:</label>
          <input type="text" id="fda_ndc_code" name="fda_ndc_code" required />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Create Drug
          </button>
        </div>

      </form>
    </div>
  );
}
