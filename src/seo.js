// Title and description for every page. The browser uses this table, and so does
// scripts/prerender.mjs, which writes one HTML file per path at build time.
import{allPractices,attorneys,cases,posts,practicePath,departmentPath,casePath,postPath}from'./data.js';
import{departmentDetails,caseDetails,articles}from'./details.js';

export const FIRM='AMA ETUWEWE (SAN) & CO.';
export const fullTitle=title=>title?`${title} | ${FIRM}`:`${FIRM} | Legal Practitioners, Arbitrators & Notary Public`;
export const notFoundMeta=['Page Not Found','The page you requested could not be found.'];

export const pageMeta={
 '/':[null,'Legal practitioners, arbitrators and notary public in Warri and Abuja, serving corporate and individual clients across Nigeria since 1998.'],
 '/about':['Our Firm','Meet the firm, its founding partner Ama Vemaark Etuwewe, SAN, and the principles that guide its work.'],
 '/practice-areas':['Practice Areas','Litigation, arbitration, energy, oil and gas, real estate, corporate law and more.'],
 '/case-studies':['Clientele & Briefs','Selected legal briefs and clients across the public and private sectors.'],
 '/attorneys':['Our Attorneys',`The partners and departments of ${FIRM}`],
 '/blog':['Latest Insights','Legal perspectives on energy, property, commercial agreements and more.'],
 '/contact':['Contact','Request a consultation or visit our offices in Warri and Abuja.']
};
allPractices.forEach(p=>{pageMeta[practicePath(p[0])]=[p[0],p[2]]});
attorneys.forEach(a=>{pageMeta[departmentPath(a.name)]=[`${a.name} Department`,departmentDetails[a.name].body]});
cases.forEach(c=>{pageMeta[casePath(c)]=[c.title,caseDetails[c.type].body]});
posts.forEach(p=>{pageMeta[postPath(p)]=[p.title,articles[p.title].lead]});
