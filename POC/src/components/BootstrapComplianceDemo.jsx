import React from 'react';

/**
 * BootstrapComplianceDemo
 * 
 * This file contains React components meant for testing the Design Compliance Agent.
 * Some components are compliant, others are intentionally NOT compliant.
 */

const BootstrapComplianceDemo = () => {
  return (
    <div className="container mt-5">
      <h1>Design Compliance Test</h1>

      <section className="mb-4">
        <h2>Buttons</h2>
        {/* COMPLIANT: Base button with variant */}
        <button type="button" className="btn btn-primary">
          Submit
        </button>

        {/* VIOLATION: Missing 'btn' base class, using incorrect variant name */}
        <div className="border border-danger p-2 mb-2">
          <button type="button" className="primary-button-custom">
            Invalid Button
          </button>
          <br />
          <small className="text-danger">Violation: Missing 'btn' base class, using incorrect variant name</small>
        </div>

        {/* VIOLATION: Using <a> as button without role="button" */}
        <div className="border border-danger p-2 mb-2">
          <a href="#" className="btn btn-secondary">
            Anchor as Button (No Role)
          </a>
          <br />
          <small className="text-danger">Violation: Using &lt;a&gt; as button without role="button"</small>
        </div>

        {/* VIOLATION: Disabled anchor button missing aria-disabled */}
        <div className="border border-danger p-2 mb-2">
          <a className="btn btn-primary disabled" href="#">
            Disabled Anchor (Missing ARIA)
          </a>
          <br />
          <small className="text-danger">Violation: Disabled anchor button missing aria-disabled</small>
        </div>
      </section>

      <section className="mb-4">
        <h2>Forms</h2>
        {/* COMPLIANT: Form check with correct structure */}
        <div className="form-check">
          <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
          <label className="form-check-label" htmlFor="flexCheckDefault">
            Default checkbox
          </label>
        </div>

        {/* VIOLATION: Missing label 'for' attribute, incorrect checkbox class */}
        <div className="border border-danger p-2 mb-2">
          <div>
            <input type="checkbox" className="custom-check" />
            <label>Missing accessibility link</label>
          </div>
          <br />
          <small className="text-danger">Violation: Missing label 'for' attribute, incorrect checkbox class</small>
        </div>
      </section>

      <section className="mb-4">
        <h2>Typography</h2>
        {/* COMPLIANT: Using display headings */}
        <h1 className="display-1">Big Text</h1>

        {/* VIOLATION: Using non-standard utility for font size */}
        <div className="border border-danger p-2 mb-2">
          <p style={{ fontSize: '48px' }}>Manual Font Size (Use display-x or hx classes)</p>
          <br />
          <small className="text-danger">Violation: Using non-standard utility for font size</small>
        </div>
      </section>
    </div>
  );
};

export default BootstrapComplianceDemo;
