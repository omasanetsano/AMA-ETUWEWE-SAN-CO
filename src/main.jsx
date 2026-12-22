import{createRoot}from'react-dom/client';
import{flushSync}from'react-dom';
import{MotionConfig}from'framer-motion';
import{Header,InnerHero,CTA,SharedFooter,PageEffects}from'./components.jsx';
import{allPractices,attorneys,cases,posts,practicePath,departmentPath,casePath,postPath}from'./data.js';
import{practiceDetails,departmentDetails,caseDetails,articles}from'./details.js';
import HomePage from'./pages/HomePage.jsx';
import AboutPage from'./pages/AboutPage.jsx';
import PracticesPage from'./pages/PracticesPage.jsx';
import CasesPage from'./pages/CasesPage.jsx';
import AttorneysPage from'./pages/AttorneysPage.jsx';
import BlogPage from'./pages/BlogPage.jsx';
import ContactPage from'./pages/ContactPage.jsx';
import{PracticeDetail,DepartmentDetail,CaseDetail,ArticlePage}from'./pages/DetailPages.jsx';
import'./styles.css';

const FIRM='AMA ETUWEWE (SAN) & CO.';

// path -> [page, title, description]
const routes={
 '/':[<HomePage/>,null,'Legal practitioners, arbitrators and notary public in Warri and Abuja, serving corporate and individual clients across Nigeria since 1998.'],
 '/about':[<AboutPage/>,'Our Firm','Meet the firm, its founding partner Ama Vemaark Etuwewe, SAN, and the principles that guide its work.'],
 '/practice-areas':[<PracticesPage/>,'Practice Areas','Litigation, arbitration, energy, oil and gas, real estate, corporate law and more.'],
 '/case-studies':[<CasesPage/>,'Clientele & Briefs','Selected legal briefs and clients across the public and private sectors.'],
 '/attorneys':[<AttorneysPage/>,'Our Attorneys','The partners and departments of AMA ETUWEWE (SAN) & CO.'],
 '/blog':[<BlogPage/>,'Latest Insights','Legal perspectives on energy, property, commercial agreements and more.'],
 '/contact':[<ContactPage/>,'Contact','Request a consultation or visit our offices in Warri and Abuja.']
};
allPractices.forEach(p=>{routes[practicePath(p[0])]=[<PracticeDetail practice={p}/>,p[0],p[2]]});
attorneys.forEach(a=>{routes[departmentPath(a.name)]=[<DepartmentDetail department={a}/>,`${a.name} Department`,departmentDetails[a.name].body]});
cases.forEach(c=>{routes[casePath(c)]=[<CaseDetail item={c}/>,c.title,caseDetails[c.type].body]});
posts.forEach(p=>{routes[postPath(p)]=[<ArticlePage post={p}/>,p.title,articles[p.title].lead]});

const notFound=[<><InnerHero eyebrow="PAGE NOT FOUND" title="The page you requested could not be found."/><CTA/><SharedFooter/></>,'Page Not Found','The page you requested could not be found.'];
const path=location.pathname.replace(/\/+$/,'')||'/';
const[page,title,description]=Object.hasOwn(routes,path)?routes[path]:notFound;
document.title=title?`${title} | ${FIRM}`:`${FIRM} | Legal Practitioners, Arbitrators & Notary Public`;
document.querySelector('meta[name="description"]').content=description;

// Rendered synchronously so the page is ready when the browser cross-fades to it.
const root=createRoot(document.getElementById('root'));
flushSync(()=>root.render(<MotionConfig reducedMotion="user"><PageEffects/><Header/>{page}</MotionConfig>));
