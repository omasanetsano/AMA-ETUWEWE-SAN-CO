import{createRoot}from'react-dom/client';
import{flushSync}from'react-dom';
import{MotionConfig}from'framer-motion';
import{Header,InnerHero,CTA,SharedFooter,PageEffects}from'./components.jsx';
import{allPractices,attorneys,cases,posts,practicePath,departmentPath,casePath,postPath}from'./data.js';
import{pageMeta,notFoundMeta,fullTitle}from'./seo.js';
import HomePage from'./pages/HomePage.jsx';
import AboutPage from'./pages/AboutPage.jsx';
import PracticesPage from'./pages/PracticesPage.jsx';
import CasesPage from'./pages/CasesPage.jsx';
import AttorneysPage from'./pages/AttorneysPage.jsx';
import BlogPage from'./pages/BlogPage.jsx';
import ContactPage from'./pages/ContactPage.jsx';
import{PracticeDetail,DepartmentDetail,CaseDetail,ArticlePage}from'./pages/DetailPages.jsx';
import'./styles.css';

const pages={
 '/':<HomePage/>,
 '/about':<AboutPage/>,
 '/practice-areas':<PracticesPage/>,
 '/case-studies':<CasesPage/>,
 '/attorneys':<AttorneysPage/>,
 '/blog':<BlogPage/>,
 '/contact':<ContactPage/>
};
allPractices.forEach(p=>{pages[practicePath(p[0])]=<PracticeDetail practice={p}/>});
attorneys.forEach(a=>{pages[departmentPath(a.name)]=<DepartmentDetail department={a}/>});
cases.forEach(c=>{pages[casePath(c)]=<CaseDetail item={c}/>});
posts.forEach(p=>{pages[postPath(p)]=<ArticlePage post={p}/>});

const path=location.pathname.replace(/\/+$/,'')||'/',found=Object.hasOwn(pages,path);
const page=found?pages[path]:<><InnerHero eyebrow="PAGE NOT FOUND" title="The page you requested could not be found."/><CTA/></>;
const[title,description]=found?pageMeta[path]:notFoundMeta;
document.title=fullTitle(title);
document.querySelector('meta[name="description"]').content=description;

// Rendered synchronously so the page is ready when the browser cross-fades to it.
const root=createRoot(document.getElementById('root'));
flushSync(()=>root.render(<MotionConfig reducedMotion="user"><a className="skip-link" href="#main">Skip to main content</a><PageEffects/><Header/><main id="main" tabIndex={-1}>{page}</main><SharedFooter/></MotionConfig>));
