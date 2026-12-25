export function ProjectArt({repo}: {repo: string}) {
  const type = repo === "pelajarin-dinamis" ? "learn" : repo === "SatSet-Web" ? "ride" : repo === "AdoptMeow" ? "adopt" : repo === "Rakit-PC-Builder" ? "pc" : repo === "Mulmed_game" ? "novel" : "game";
  const screenshot = repo === "pelajarin-dinamis" ? "/images/projects/pelajarin.png" : repo === "SatSet-Web" ? "/images/projects/satset.png" : repo === "AdoptMeow" ? "/images/projects/adoptmeow.png" : repo === "Rakit-PC-Builder" ? "/images/projects/rakit-pc-builder.png" : repo === "TMD-2" ? "/images/projects/skybreaker.png" : null;
  return <div className={`project-art art-${type}`} aria-hidden="true">
    <svg viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice">
      <defs><pattern id={`grid-${type}`} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0v22" fill="none" stroke="currentColor" strokeOpacity=".13" strokeWidth="1"/></pattern></defs>
      <rect width="360" height="150" fill={`url(#grid-${type})`}/>
      {type === "learn" && <g stroke="currentColor" strokeWidth="2" fill="none">
        <rect x="92" y="23" width="177" height="104" rx="9" fill="var(--art-fill)"/>
        <path d="M92 42h177M105 33h3m7 0h3m7 0h3M111 57h48m-48 10h35m-35 10h43"/>
        <path d="m187 62 23-10 23 10-23 10-23-10Zm7 5v16q16 13 32 0V67m7-5v18"/>
        <path d="M111 104h125" strokeWidth="6" opacity=".65"/>
      </g>}
      {type === "ride" && <g stroke="currentColor" strokeWidth="2" fill="none">
        <path d="M26 105 103 43l67 55 64-69 98 79M22 48l83 78 83-87 90 79 62-61" opacity=".55"/>
        <path d="M93 99c42-60 78 36 119-20s60-19 80-29" strokeWidth="4" strokeLinecap="round" strokeDasharray="6 6"/>
        <path d="M90 98c-20-22-13-34 0-34s20 12 0 34Zm200-48c-18-20-12-31 0-31s18 11 0 31Z" fill="var(--art-fill)"/>
        <circle cx="90" cy="75" r="4"/><circle cx="290" cy="29" r="4"/>
      </g>}
      {type === "adopt" && <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round">
        <path d="M130 65 122 26l32 23q26-10 52 0l32-23-8 39q13 14 10 30-5 30-60 31-55-1-60-31-3-16 10-30Z" fill="var(--art-fill)"/>
        <path d="M146 77q8-8 16 0m36 0q8-8 16 0m-44 12 10 6 10-6m-10 6v8m-24-4-27-4m75 4 27-4"/>
      </g>}
      {type === "pc" && <g stroke="currentColor" strokeWidth="2" fill="none">
        <rect x="121" y="29" width="117" height="92" rx="8" fill="var(--art-fill)"/>
        <rect x="150" y="49" width="60" height="50" rx="4"/><rect x="162" y="59" width="36" height="30" rx="3"/>
        {[0,1,2,3,4].map(i => <path key={i} d={`M${151+i*14} 29v-9m0 101v9M121 ${43+i*17}h-10m127 0h10`}/>)}
      </g>}
      {type === "novel" && <g stroke="currentColor" strokeWidth="2" fill="none">
        <circle cx="183" cy="75" r="48" fill="var(--art-fill)"/>
        <path d="M183 31q8 27 22 39 16 18 0 37-20 23-43 1-15-17-1-36 8-10 13-26 1 18 10 26 10-19-1-41Z"/>
        <path d="M100 50h10m-5-5v10m148 39h12m-6-6v12"/>
      </g>}
      {type === "game" && <g stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round">
        <path d="m180 20 32 85-32-13-32 13 32-85Z" fill="var(--art-fill)"/>
        <path d="M180 39v44m-54 7-13 17 25-8m96-9 13 17-25-8M166 111l-7 20m35-20 7 20"/>
        <circle cx="92" cy="47" r="3"/><circle cx="266" cy="57" r="3"/>
      </g>}
    </svg>
    {screenshot && <img className="project-screenshot object-cover object-top" src={screenshot} alt="" onError={event => { event.currentTarget.style.display = "none"; }} />}
    <span className="art-corner">RF / PROJECT</span>
  </div>;
}

