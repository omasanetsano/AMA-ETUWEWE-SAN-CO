import{Gavel,Handshake,Lightning,HouseLine,GasPump,Briefcase,Buildings,Files,TrendDown,Bank,Airplane,Anchor,HardHat,GlobeHemisphereWest,Leaf,CellTower,MagnifyingGlass,ShieldCheck,HandHeart,Medal,Eye,Scales,GraduationCap,Broadcast,Drop,FileMagnifyingGlass,Chat,Strategy,UsersThree}from'@phosphor-icons/react';

export const slugify=s=>s.toLowerCase().replaceAll('&','and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const practicePath=name=>`/practice-areas/${slugify(name)}`;
export const departmentPath=name=>`/attorneys/${slugify(name)}`;
export const casePath=c=>`/case-studies/${slugify(c.type)}-${cases.indexOf(c)+1}`;
export const postPath=p=>`/blog/${slugify(p.title)}`;

export const offices=[
 {name:'Warri Head Office',city:'Warri',lines:['Gottgunst Villa, 27 Gbiaye Street,','3rd Marine Gate, Warri, Delta State'],query:'27 Gbiaye Street, Warri, Delta State, Nigeria'},
 {name:'Abuja Office',city:'Abuja',lines:['Plot 450, 45 Road, 1st Avenue,','Gwarinpa, Abuja, FCT'],query:'45 Road, 1st Avenue, Gwarinpa, Abuja, Nigeria'}
];
export const contact={email:'info@amaetulegal.org'};

export const practices=[
 ['Litigation',Gavel,'Robust representation across trial and appellate courts, including the Federal High Court, Court of Appeal and Supreme Court.'],
 ['Arbitration',Handshake,'Efficient dispute resolution and arbitration counsel focused on fair, practical outcomes.'],
 ['Energy Law',Lightning,'Specialist advice for power, natural resources and renewable energy projects across Nigeria’s energy sector.'],
 ['Real Estate',HouseLine,'Land acquisition, title verification, perfection of instruments, conveyancing and property development.'],
 ['Oil & Gas Law',GasPump,'Counsel for the upstream, midstream and downstream petroleum industry, including host community trusts and compliance under the Petroleum Industry Act 2021.'],
 ['Corporate Law',Briefcase,'Company formation, corporate governance, commercial contracts, banking, mergers and regulatory compliance for businesses of all sizes.']
];
export const allPractices=[...practices,
 ['Company & Corporate Governance',Buildings,'Governance structures, company operations and corporate compliance.'],
 ['Commercial Law',Files,'Practical advice for transactions, contracts and commercial relationships.'],
 ['Insolvency & Debt Recovery',TrendDown,'Business restructuring, receivership, liquidation and commercial debt recovery.'],
 ['Banking Law',Bank,'Legal advice for banking operations, finance and related disputes.'],
 ['Aviation Law',Airplane,'Advisory and dispute resolution for aviation operations, transactions and asset disputes.'],
 ['Maritime & Law of the Sea',Anchor,'Shipping, admiralty claims, marine insurance and law of the sea matters.'],
 ['Labour Law',HardHat,'Employment, workplace and labour-relations counsel.'],
 ['Immigration Law',GlobeHemisphereWest,'Guidance for immigration processes affecting individuals and organisations.'],
 ['Environment & Pollution Law',Leaf,'Environmental compliance, pollution matters and related disputes.'],
 ['Telecommunications',CellTower,'Commercial and regulatory counsel for telecommunications matters.'],
 ['Civil Investigations',MagnifyingGlass,'Careful legal investigation and evidence-led advisory support.']
];
export const cases=[
 {img:'/images/case1.jpg',type:'CONTRACTUAL REVIEW',icon:FileMagnifyingGlass,title:'Reviewing contractual documents for Chevron Nigeria Limited and its affiliates',result:'ENERGY ADVISORY'},
 {img:'/images/case2.jpg',type:'GAS SALES AGREEMENTS',icon:GasPump,title:'Negotiating and drafting agreements between Nigerian Gas Company and industrial end-users',result:'TRANSACTIONAL COUNSEL'},
 {img:'/images/case3.jpg',type:'OIL SPILL COMPENSATION',icon:Drop,title:'Lead negotiation for compensation payments to host communities',result:'NEGOTIATION'},
 {img:'/images/ama-etuwewe-office-hd.jpg',type:'REGULATORY COMPLIANCE',icon:ShieldCheck,title:'Legislative and regulatory advisory for major energy-sector clients',result:'COMPLIANCE'},
 {img:'/images/counsel.jpg',type:'DEBT RECOVERY',icon:TrendDown,title:'Large-scale debt recovery for Nigerian banks and institutions',result:'FINANCIAL SERVICES'},
 {img:'/images/hero.jpg',type:'ARBITRATION',icon:Handshake,title:'Complex arbitration involving corporate and petroleum-sector parties',result:'DISPUTE RESOLUTION'}
];
export const values=[['Integrity in practice',ShieldCheck,'Responsibility, discretion and respect guide every instruction.'],['Commitment to clients',HandHeart,'Focused attention and practical representation at every stage.'],['Excellence in service',Medal,'Careful preparation and high standards in every interaction.'],['Trust & transparency',Eye,'Clear advice, realistic expectations and dependable communication.']];
export const navLinks=[['Home','/'],['Our Firm','/about'],['Practice Areas','/practice-areas'],['Case Studies','/case-studies'],['Attorneys','/attorneys'],['Blog','/blog']];
export const attorneys=[
 {name:'Commercial Law',icon:Briefcase,role:'Corporate governance, banking, insolvency, debt recovery, oil and gas, and commercial transactions'},
 {name:'Constitutional Law',icon:Scales,role:'Constitutional litigation, human rights, international relations and public law'},
 {name:'Civil Litigation',icon:Gavel,role:'Civil disputes, appellate advocacy, arbitration, investigations and alternative dispute resolution'}
];
export const partners=[
 {name:'Ama Vemaark Etuwewe, SAN',role:'Principal & Founding Partner',img:'/images/ama-etuwewe-principal-hd.jpg'},
 {name:'Sanchez Agumor, Esq.',role:'Partner & Head of Chambers',img:'/images/partner-sanchez-agumor.jpg'},
 {name:'Evarista Ilokhor, Esq.',role:'Partner',img:'/images/partner-evarista-ilokhor.jpg'}
];
export const posts=[
 {title:'Petroleum Industry Act 2021: impact, challenges and opportunities',cat:'Energy law',icon:Lightning,date:'August 2025',img:'/images/blog-1.jpg'},
 {title:'What to expect during your first legal consultation',cat:'Legal process',icon:Chat,date:'May 8, 2026',img:'/images/blog-2.jpg'},
 {title:'Understanding the importance of a clear legal strategy',cat:'Firm insights',icon:Strategy,date:'May 13, 2026',img:'/images/blog-3.jpg'},
 {title:'Protecting your interests in a commercial agreement',cat:'Corporate law',icon:Briefcase,date:'May 19, 2026',img:'/images/case1.jpg'},
 {title:'Five questions to ask before a property transaction',cat:'Real estate',icon:HouseLine,date:'May 25, 2026',img:'/images/case3.jpg'},
 {title:'Preparing well for a sensitive family matter',cat:'Private client',icon:UsersThree,date:'June 2, 2026',img:'/images/case2.jpg'}
];
// A path is the client's own logo; an icon stands in where no official file was found.
export const clients=[
 ['Shell Petroleum Development Company','/images/clients/shell.svg'],
 ['Chevron Nigeria Limited','/images/clients/chevron.svg'],
 ['Chevron U.S.A. Inc.','/images/clients/chevron.svg'],
 ['Nigerian National Petroleum Corporation','/images/clients/nnpc.svg'],
 ['Nigerian Gas Company','/images/clients/nnpc.svg'],
 ['Delta State Government','/images/clients/delta.png'],
 ['NDDC','/images/clients/nddc.png'],
 ['DESOPADEC',Buildings],
 ['Bureau of Public Enterprise','/images/clients/bpe.png'],
 ['Petroleum Training Institute','/images/clients/pti.png'],
 ['First Bank of Nigeria','/images/clients/firstbank.svg'],
 ['Sterling Bank','/images/clients/sterling.png'],
 ['Guaranty Trust Bank','/images/clients/gtbank.svg'],
 ['United Bank for Africa','/images/clients/uba.svg'],
 ['FCMB','/images/clients/fcmb.png'],
 ['Wema Bank','/images/clients/wema.svg'],
 ['Unity Bank',Bank],
 ['MTN Nigeria','/images/clients/mtn.svg'],
 ['Pinnacle Communications',Broadcast],
 ['INTELS Nigeria','/images/clients/intels.png']
];
