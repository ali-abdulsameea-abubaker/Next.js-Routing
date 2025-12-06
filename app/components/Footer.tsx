// StAuth10222: I Ali Abubaker, 000857347 certify that this material is my original work. 
// No other person's work has been used without due acknowledgement. 
// I have not made my work available to anyone else.
/**
 * Footer component.
 * displays the assignment details and the current year.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Drugs Catalog - Assignment #5</p>
    </footer>
  );
}
