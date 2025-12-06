// StAuth10222: I Ali Abubaker, 000857347 certify that this material is my original work. 
// No other person's work has been used without due acknowledgement. 
// I have not made my work available to anyone else.

/**
 * Navigation menu.
 * Shows links to main pages.
 */
import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="nav">
      <Link href="/">Home</Link>
      <Link href="/drugs">Drugs</Link>
      <Link href="/admin">Admin</Link>
    </nav>
  );
}
