import React, { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      program: props.program || 'BS Information Technology',
      specialization: props.specialization || 'Cloud Computing',
      yearLevel: props.yearLevel || '2nd Year Undergraduate',
      department:
        props.department || 'School of Computing and Information Technologies (SoCIT)',
      institution: props.institution || 'Asia Pacific College',
      campus: props.campus || 'Magallanes, Makati City',
    };
  }

  render() {
    const {
      program,
      specialization,
      yearLevel,
      department,
      institution,
      campus,
    } = this.state;

    return (
      <section className="apc-banner" title="Official Student Status">
        <div className="apc-credential-header">
          <span className="apc-credential-label">Student Credential</span>
          <h3 className="apc-credential-program">
            {program} ({specialization})
          </h3>
          <p className="apc-credential-year">{yearLevel}</p>
        </div>

        <div className="apc-credential-meta">
          <p>
            <strong>Department:</strong> {department}
          </p>
          <p>
            <strong>Campus:</strong> {institution}, {campus}
          </p>
        </div>
      </section>
    );
  }
}

export default LegacyBadge;
