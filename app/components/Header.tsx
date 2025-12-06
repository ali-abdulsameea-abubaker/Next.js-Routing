// StAuth10222: I Ali Abubaker, 000857347 certify that this material is my original work. 
// No other person's work has been used without due acknowledgement. 
// I have not made my work available to anyone else.

/**
 * Header component.
 * displays the navigation menu, title, and subtitle.
 */
import Nav from './Nav';

export default function Header() {
  return (
    <header className="header">
      <h1>Drugs Catalog</h1>
      <p>Next.js Server Components Assignment</p>
      <Nav />
    </header>
  );
}
