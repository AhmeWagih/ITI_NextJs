import Toast from "@/components/Toast";
import { getSession } from "next-auth/react";
import React from "react";
import Link from "next/link";

const QuotesPage = ({ quotes, session }) => {
  return (
    <div className="container mt-5 mb-5 animate-fade-in-up">
      <div className="text-center mb-5">
        <h1 className="text-h3 mb-3" style={{ color: "var(--md-primary)" }}>Inspiring Quotes</h1>
        <p className="text-h6 text-muted">Discover wisdom from around the world.</p>
      </div>

      {!session && (
        <div className="md-paper p-3 mb-5 d-flex justify-content-center align-items-center gap-3 border-start border-warning border-4 mx-auto" style={{ backgroundColor: "#FFF8E1", maxWidth: "600px" }}>
          <i className="material-icons text-warning">lock</i>
          <div className="text-start">
            <h6 className="mb-0 text-dark fw-medium">Limited View</h6>
            <span className="text-body2 text-muted">Sign in to see the complete collection of quotes.</span>
          </div>
        </div>
      )}

      <div className="row g-4">
        {quotes.map((q) => (
          <div key={q.id} className="col-md-6 col-lg-4">
            <div className="md-card h-100 position-relative p-4">
              <i className="material-icons position-absolute top-0 start-0 m-3 text-muted opacity-25" style={{ fontSize: "48px" }}>format_quote</i>
              
              <div className="card-body px-0 pt-4 pb-0 flex-grow-1 position-relative z-1">
                <p className="text-h6 text-dark fw-light" style={{ lineHeight: "1.6" }}>
                  {q.quote}
                </p>
              </div>
              
              <div className="mt-4 pt-3 border-top d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-2">
                  <div className="bg-light rounded-circle d-flex justify-content-center align-items-center border" style={{ width: "32px", height: "32px" }}>
                    <span className="text-muted fw-bold" style={{ fontSize: "14px" }}>{q.author.charAt(0)}</span>
                  </div>
                  <span className="text-body2 fw-medium text-muted">
                    {q.author}
                  </span>
                </div>
                <Link
                  href={`/quotes/${q.id}`}
                  className="btn btn-text text-secondary px-2"
                >
                  Read More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Toast quotes={quotes} />
    </div>
  );
};

export default QuotesPage;

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/pages/api/auth/[...nextauth]";

export async function getServerSideProps(context) {
  const session = await getServerSession(context.req, context.res, authOptions);
  const res = await fetch("https://dummyjson.com/quotes");
  const data = await res.json();
  const quotes = session ? data.quotes : data.quotes.slice(0, 3);
  return {
    props: {
      quotes,
      session: session ? JSON.parse(JSON.stringify(session)) : null,
    },
  };
}