import {readFileSync,writeFileSync} from 'node:fs';
const rows=JSON.parse(readFileSync('qa/references.json','utf8'));
const evidence=JSON.parse(readFileSync('qa/evidence/references/results.json','utf8'));
const web={
 12:'Textual. Live CurseForge listing and file navigation read via web search. Browser access returned 403.',
 24:'Textual. The official homepage was read via web search. Browser connection rejected HTTP/2.',
 26:'Textual. The community component index was read via web search; browser capture from the first pass is also retained.',
 27:'Secondary reference from the supplied dossier only. The browser did not load the page and no extractable text was available. Excluded from the verified total.',
 32:'Optional verification; the Creator portal already covers pack documentation.',
};
const esc=(s)=>String(s).replaceAll('|','\\|');
const attempts=evidence.map(row=>row.shots?.length===2?1:0).reduce((a,b)=>a+b,0);
const output=[
 '# Reference research',
 '',
 'Research date: 28 November 2026. Screenshots were captured locally in Microsoft Edge at 1440 × 900 and 390 × 844. Browser evidence records the landing page as observed, including provider overlays. Capture files remain local because they depict other sites.',
 '',
 'The matrix includes 33 attempted references, with '+attempts+' complete paired captures. Similar domains are counted as distinct pages only for distinct page contents. The first 30 counted references independently cover editors, distribution, portfolios, documentation and game UI. The bedrock-core attempt was not counted. Official sources and editorial references have distinct roles.',
 '',
 '## Design decisions from the comparison',
 '',
 '- Creative tools make the product legible with a real screenshot beside the initial action. Use the asymmetrical hero and gallery. Reject copying software logos, artwork or page templates.',
 '- Download pages reveal architecture, channel and requirements near the asset. Keep these in the distribution area and surface the release state directly on the home page.',
 '- Portfolios organize work by project evidence and clear authorship. Use a mixed-aspect selection on home and searchable rows in the full catalog. Exclude stats, profiles and client claims that cannot be verified.',
 '- Use self-hosted fonts, simple dividers, rectangular focus and solid hover states. Anthropic and VITON13 are design heuristics rather than means of detecting authorship. Review overly rounded cards, color effects, decorative badges and repeated grid density.',
 '',
 '| Area | Page | Evidence | Pattern | Decision |',
 '| --- | --- | --- | --- | --- |',
 ...rows.map(([group,name,url,pattern,decision],i)=>{
  const e=evidence[i];
  const proof=e.shots?.length===2?'Visual. Desktop and mobile pair '+e.shots.map(esc).join(', ')+'.':web[i]||(e.status<400&&e.status?'Textual. HTTP '+e.status+'; title/headings recorded locally.':'Browser access unavailable for this attempt.');
  return '| '+[group,'['+name+']('+url+')',proof,pattern,decision].map(esc).join(' | ')+' |';
 }),
 '',
 'Font licenses and screenshot provenance are recorded in [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md). Platform, advertising and privacy references appear in [MONETIZATION.md](MONETIZATION.md).',
];
writeFileSync('RESEARCH.md',output.join('\n')+'\n');