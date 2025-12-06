// StAuth10222: I Ali Abubaker, 000857347 certify that this material is my original work. 
// No other person's work has been used without due acknowledgement. 
// I have not made my work available to anyone else.

/**
 * Get one drug by ID.
 */
async function fetchDrugById(id: string) {
  const res = await fetch(`http://localhost:4000/drugs/${id}`, { 
    next: { revalidate: 60 }
  });

  if (!res.ok) {
    if (res.status === 404) return null;
    throw new Error('Failed to fetch drug');
  }

  return res.json();
}

/**
 * Get all drugs.
 */
async function fetchAllDrugs() {
  const res = await fetch('http://localhost:4000/drugs');
  if (!res.ok) return [];
  return res.json();
}

/**
 * For the first 100 medications, create static pages.
 */
export async function generateStaticParams() {
  const drugs = await fetchAllDrugs();
  const first100 = drugs.slice(0, 100);

  return first100.map((drug: any) => ({
    drugid: drug.id.toString(),
  }));
}

import Link from 'next/link';

interface Props {
  params: { drugid: string };
}

export default async function DrugDetailPage({ params }: Props) {
  const drug = await fetchDrugById(params.drugid);

  if (!drug) {
    return (
      <div className="card">
        <h2>Drug Not Found</h2>
        <p>No drug with ID {params.drugid} exists.</p>
        <Link href="/drugs" className="link">Back to Drugs</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Drug Details</h2>
      <Link href="/drugs" className="link">back</Link>

      <table className="table">
        <tbody>
          <tr>
            <th>ID</th>
            <td>{drug.id}</td>
          </tr>
          <tr>
            <th>Drug Company</th>
            <td>{drug.drug_company}</td>
          </tr>
          <tr>
            <th>Drug Name</th>
            <td>{drug.drug_name}</td>
          </tr>
          <tr>
            <th>FDA NDC Code</th>
            <td>{drug.fda_ndc_code}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
