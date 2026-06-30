import React from 'react'
import Card from './components/Card';

const App = () => {
 const jobOpenings = [
  {
    brandLogo: "/logos/google.png",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Frontend Software Engineer",
    tag1: "Full Time",
    brandLogo: "https://imgs.search.brave.com/PsanueEp7SAOLA61KB6mvn29FjQGyN3H1sHFQvaQdlw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzUv/MTk1LzQyOS9zbWFs/bC9uZXctZ29vZ2xl/LWxvZ28tcm91bmRl/ZC1zcXVhcmUtdHJh/bnNwYXJlbnQtYmFj/a2dyb3VuZC1mcmVl/LXBuZy5wbmc",
    tag2: "Junior Level",
    pay: "$58/hr",
    location: "Bengaluru, India",
  },
  {
    brandLogo: "/logos/microsoft.png",
    companyName: "Microsoft",
    datePosted: "5 days ago",
    post: "Backend Software Engineer",
    tag1: "Full Time",
    brandLogo: "https://imgs.search.brave.com/HOsu_Xp5ZmWdcqfm1dQYqJ9-HSe8NfsCIJ85rCauOlc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjgv/MzM5Lzk2Mi9zbWFs/bC9taWNyb3NvZnQt/aWNvbi1sb2dvLXN5/bWJvbC1mcmVlLXBu/Zy5wbmc",
    tag2: "Mid Level",
    pay: "$64/hr",
    location: "Hyderabad, India",
  },
  {
    brandLogo: "/logos/apple.png",
    companyName: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full Time",
    brandLogo: "https://imgs.search.brave.com/DzF429iIjcgfhk0pJCKDMQYDLonOYkei9DZ_3Yl8s8A/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAyMi8w/OS8xOC8xOC80MC9h/cHBsZS1sb2dvLTc0/NjM3OTVfNjQwLnBu/Zw",
    tag2: "Senior Level",
    pay: "$82/hr",
    location: "Cupertino, CA, USA",
  },
  {
    brandLogo: "/logos/meta.png",
    companyName: "Meta",
    datePosted: "3 days ago",
    post: "React Frontend Engineer",
    tag1: "Full Time",
    brandLogo: "https://imgs.search.brave.com/nvgxp2CWGH1NghV8Nz5VPmdyEUIAlScJRVNegnL75wM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjYv/MTM1LzMxOS9zbWFs/bC9tZXRhLXNvY2lh/bC1tZWRpYS1zeW1i/b2wtbG9nby1kZXNp/Z24taWxsdXN0cmF0/aW9uLXdpdGgtYmxh/Y2stYmFja2dyb3Vu/ZC1mcmVlLXZlY3Rv/ci5qcGc",
    tag2: "Junior Level",
    pay: "$70/hr",
    location: "Menlo Park, CA, USA",
  },
  {
    brandLogo: "/logos/amazon.png",
    companyName: "Amazon",
    datePosted: "10 days ago",
    post: "Cloud Support Engineer",
    tag1: "Full Time",
    brandLogo: "https://imgs.search.brave.com/FpnyRNRoovwDAwTfn4Un-es4uQ_6nByUIFalpA3R9EE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdDMu/ZGVwb3NpdHBob3Rv/cy5jb20vMTAwMTg2/MC8xNjM3NS9pLzQ1/MC9kZXBvc2l0cGhv/dG9zXzE2Mzc1NzYz/Mi1zdG9jay1waG90/by1hbWF6b24tbG9n/by1vbi1hLXdoaXRl/LmpwZw",
    tag2: "Entry Level",
    pay: "$49/hr",
    location: "Seattle, WA, USA",
  },
  {
    brandLogo: "/logos/netflix.png",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "Full Stack Developer",
    tag1: "Full Time",
    brandLogo: "https://imgs.search.brave.com/AlwbkptPluIR7ZtEDYw6q_aaB89dEZzsCioTTHA5Rd8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTcv/Mzk2LzgwNC9zbWFs/bC9uZXRmbGl4LW1v/YmlsZS1hcHBsaWNh/dGlvbi1sb2dvLWZy/ZWUtcG5nLnBuZw",
    tag2: "Senior Level",
    pay: "$88/hr",
    location: "Los Gatos, CA, USA",
  },
  {
    brandLogo: "/logos/nvidia.png",
    companyName: "NVIDIA",
    datePosted: "4 days ago",
    post: "AI Software Engineer",
    tag1: "Full Time",
    brandLogo: "https://imgs.search.brave.com/Mdw_KXcrA6JYW-aAcMYYPzHhfeVeeF_n4zQiXbnIDxs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bG9nby53aW5lL2Ev/bG9nby9OdmlkaWEv/TnZpZGlhLUxvZ28u/d2luZS5zdmc",
    tag2: "Mid Level",
    pay: "$76/hr",
    location: "Santa Clara, CA, USA",
  },
  {
    brandLogo: "/logos/openai.png",
    companyName: "OpenAI",
    datePosted: "6 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    brandLogo: "https://imgs.search.brave.com/zpUbk1n8yJL7vb57vGnPHrCYMBTCg4BhEXJJiImb8TI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly8xMDAw/bG9nb3MubmV0L3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDI0LzA3/L09wZW5BSS1FbWJs/ZW0tNTAweDI4MS5w/bmc", 
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "San Francisco, CA, USA",
  },
  {
    brandLogo: "/logos/adobe.png",
    companyName: "Adobe",
    datePosted: "3 weeks ago",
    post: "UI/UX Software Engineer",
    tag1: "Part Time",
    brandLogo: "https://imgs.search.brave.com/7WFkfqyWslwegSSbNQh7X2QnXxGPlMTSejIsLlyszSw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDYv/ODYxLzY2OS9zbWFs/bC9hZG9iZS1leHBy/ZXNzLWxvZ28tZnJl/ZS1wbmcucG5n",
    tag2: "Mid Level",
    pay: "$54/hr",
    location: "Noida, India",
  },
  {
    brandLogo: "/logos/salesforce.png",
    companyName: "Salesforce",
    datePosted: "8 weeks ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    brandLogo: "https://imgs.search.brave.com/8mSMbC6uCzqfwdhnwhrvSGwnYACg7fc00_FYahFsMDc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bG9nby5kZXYvc2Fs/ZXNmb3JjZS5jb20_/dG9rZW49bGl2ZV82/YTFhMjhmZC02NDIw/LTQ0OTItYWViMC1i/Mjk3NDYxZDlkZTIm/c2l6ZT0xMjgmcmV0/aW5hPXRydWUmZm9y/bWF0PXBuZw",
    tag2: "Senior Level",
    pay: "$72/hr",
    location: "Pune, India",
  },
];

  return (
    <div className='parent'>
      {jobOpenings.map(function(elem, idx){
        return  <div key={idx}>
          <Card company = {elem.companyName} datePosted = {elem.datePosted}  post = {elem.post} tag1 = {elem.tag1} brandLogo = {elem.brandLogo} tag2 = {elem.tag2} pay = {elem.pay} location = {elem.location} />
          </div>
      })}
   
       
</div>
  ) 
}

export default App