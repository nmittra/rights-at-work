export function LegalFooter() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white px-4 py-8 text-sm text-slate-600">
      <div className="mx-auto max-w-2xl space-y-4">
        <p className="font-semibold text-slate-900">
          Independent Open-Source Civic Tool (MIT Licence)
        </p>
        <p>
          <strong>Not legal advice:</strong> Rights at Work provides general
          legal information for England, Scotland, and Wales. It is not
          affiliated with, endorsed by, or connected to Acas, HM Courts &amp;
          Tribunals Service, or the UK Government. Always verify critical
          deadlines with Acas or a qualified adviser.
        </p>
        <p>
          Contains public sector information licensed under the{' '}
          <a
            href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-700 underline hover:text-sky-900"
          >
            Open Government Licence v3.0
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
