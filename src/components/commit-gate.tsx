/** An example of the approval prompt from project-setup-scripts, which has no screens of its own. */
export function CommitGate() {
  return (
    <div
      className="terminal"
      role="img"
      aria-label="Example terminal showing changed files, a proposed commit message and a prompt asking a person to approve the commit"
    >
      <pre aria-hidden="true">
        <b>$ scripts/propose-commit.sh</b>
        {`
===== git status =====
M  app/Models/Invoice.php
A  tests/Feature/InvoiceTest.php

===== proposed commit message =====
Round invoice totals to whole shillings
===================================

`}
        <b>Commit? [y]es / [N]o / [e]dit message / [d]iff: </b>
        <i />
      </pre>
    </div>
  );
}
