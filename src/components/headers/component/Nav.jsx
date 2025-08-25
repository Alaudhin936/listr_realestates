import { Link, useLocation } from "react-router-dom";

import { pagesData } from "@/data/menu";

export default function Nav() {
  const { pathname } = useLocation();
  return (
    <>
      <li>
        <Link to={`/`}>Home</Link>
      </li>
       <li>
        <Link to={`/page-about`}>About</Link>
      </li>
      <li>
        <Link to={`/page-features`}>Features</Link>
      </li>
      <li>
        <Link to={`/page-pricing`}>Pricing</Link>
      </li>
      <li>
        <Link to={`/blog`}>Blog</Link>
      </li>
      <li>
        <Link to={`/page-contact`}>Contact Us</Link>
      </li>
  
    </>
  );
}
