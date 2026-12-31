// Highlights the section link for the part of the page being read.
{
  const links=[...document.querySelectorAll('.jump a')];
  const parts=links.map(a=>document.querySelector(a.getAttribute('href')));
  const mark=()=>{
    let i=-1;
    parts.forEach((p,n)=>{if(p&&p.getBoundingClientRect().top<190)i=n});
    if(innerHeight+scrollY>=document.body.scrollHeight-4)i=links.length-1;
    links.forEach((a,n)=>a.classList.toggle('on',n===i));
  };
  if(links.length){addEventListener('scroll',mark,{passive:true});mark()}
}
