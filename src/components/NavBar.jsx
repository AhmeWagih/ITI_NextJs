import React from "react";
import Link from "next/link";
import { signOut, signIn, useSession } from "next-auth/react";
import { useRouter } from "next/router";

const NavBar = () => {
  const { data: session } = useSession();
  const router = useRouter();

  const isActive = (path) => router.pathname === path ? "active" : "";

  return (
    <nav className="navbar navbar-expand-lg md-top-app-bar position-sticky top-0 p-0">
      <div className="container-fluid px-3 d-flex align-items-center">
        <Link className="navbar-brand text-decoration-none me-4 py-0" href="/">
          NextCRUD
        </Link>
        
        <button 
          className="navbar-toggler border-0 shadow-none px-2" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarContent" 
          aria-controls="navbarContent" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <i className="material-icons" style={{ color: "var(--md-on-surface)" }}>menu</i>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 d-flex align-items-lg-center">
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/")}`} href="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/products")}`} href="/products">
                Products
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/recipes")}`} href="/recipes">
                Recipes
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/quotes")}`} href="/quotes">
                Quotes
              </Link>
            </li>
            {session && (
              <li className="nav-item">
                <Link className={`nav-link ${isActive("/users")}`} href="/users">
                  Users
                </Link>
              </li>
            )}
          </ul>
          
          <div className="d-flex align-items-center gap-3 py-2 py-lg-0">
            {session ? (
              <>
                <div className="d-flex align-items-center text-white" style={{ color: "var(--md-on-surface) !important" }}>
                  {session.user?.image && (
                    <img
                      src={session.user.image}
                      alt="avatar"
                      width="32"
                      height="32"
                      className="rounded-circle me-2"
                      style={{ objectFit: "cover" }}
                    />
                  )}
                  <span className="text-body2 d-none d-sm-block text-dark fw-medium">
                    {session.user?.name || session.user?.email}
                  </span>
                </div>
                <button
                  className="btn btn-tonal"
                  style={{ height: "36px" }}
                  onClick={() => signOut()}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                className="btn btn-primary"
                style={{ height: "36px" }}
                onClick={() => signIn()}
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
