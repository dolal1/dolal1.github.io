const apps = ["SafeBoda", "Bolt", "Faras"];

/** A blank observation from kampala-fare-study. It stays blank until there are real quotes to show. */
export function QuoteLog() {
  return (
    <div
      className="quote-log"
      role="img"
      aria-label="Blank form for one observation, with a fare and a pickup time to fill in for SafeBoda, Bolt and Faras"
    >
      <div aria-hidden="true">
        <p>Same trip, same moment</p>
        <table>
          <thead>
            <tr>
              <th>App</th>
              <th>Fare (UGX)</th>
              <th>Pickup (min)</th>
            </tr>
          </thead>
          <tbody>
            {apps.map((app) => (
              <tr key={app}>
                <td>{app}</td>
                <td>
                  <i />
                </td>
                <td>
                  <i />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
