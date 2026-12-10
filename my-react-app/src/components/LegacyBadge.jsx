import { Component } from 'react';

class LegacyBadge extends Component {
  constructor(props) {
    super(props);
    this.state = {
      campus: 'Makati City',
      standing: '2nd Year BSIT',
    };
  }

  render() {
    const { campus, standing } = this.state;

    return (
      <p className="mt-1 text-xs text-[var(--ink-muted)]" title="Official Academic Standing">
        {standing} &middot; Asia Pacific College ({campus})
      </p>
    );
  }
}

export default LegacyBadge;
