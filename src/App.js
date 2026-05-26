import React, { useState } from 'react';
import Landing from './pages/Landing';
import AppetitePage from './pages/AppetitePage';
import OrgForm from './pages/OrgForm';
import Assessment from './pages/Assessment';
import Report from './pages/Report';

export const PAGES = {
  LANDING: 'landing',
  APPETITE: 'appetite',
  ORG: 'org',
  ASSESSMENT: 'assessment',
  REPORT: 'report',
};

export default function App() {
  const [page, setPage] = useState(PAGES.LANDING);
  const [appetite, setAppetite] = useState(null);
  const [orgData, setOrgData] = useState(null);
  const [answers, setAnswers] = useState({});

  function go(p) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setPage(p);
  }

  return (
    <>
      {page === PAGES.LANDING && (
        <Landing onStart={() => go(PAGES.APPETITE)} />
      )}
      {page === PAGES.APPETITE && (
        <AppetitePage
          onNext={(a) => { setAppetite(a); go(PAGES.ORG); }}
          onBack={() => go(PAGES.LANDING)}
        />
      )}
      {page === PAGES.ORG && (
        <OrgForm
          onNext={(d) => { setOrgData(d); go(PAGES.ASSESSMENT); }}
          onBack={() => go(PAGES.APPETITE)}
        />
      )}
      {page === PAGES.ASSESSMENT && (
        <Assessment
          orgData={orgData}
          appetite={appetite}
          onComplete={(ans) => { setAnswers(ans); go(PAGES.REPORT); }}
          onBack={() => go(PAGES.ORG)}
        />
      )}
      {page === PAGES.REPORT && (
        <Report
          orgData={orgData}
          answers={answers}
          appetite={appetite}
          onRestart={() => {
            setOrgData(null);
            setAnswers({});
            setAppetite(null);
            go(PAGES.LANDING);
          }}
        />
      )}
    </>
  );
}
