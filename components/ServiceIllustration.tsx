import React from 'react';

export default function ServiceIllustration({ serviceId }: { serviceId: string }) {
  let drawing: React.ReactNode;

  switch (serviceId) {
    case 'service-business':
      drawing = <>
        <path className="pf-illustration-wire" d="M36 72h22m62 0h23m16 15v18h-46" />
        <rect className="pf-illustration-panel" x="17" y="57" width="33" height="30" rx="7" />
        <path className="pf-illustration-line" d="M27 68h13m-13 7h9" />
        <rect className="pf-illustration-highlight" x="58" y="40" width="62" height="64" rx="11" />
        <path className="pf-illustration-strong" d="M75 61h27m-27 10h21m-21 10h15" />
        <rect className="pf-illustration-panel" x="142" y="57" width="34" height="30" rx="7" />
        <path className="pf-illustration-line" d="m152 72 5 5 9-10" />
        <path className="pf-illustration-wire" d="M89 104v13H48" />
        <circle className="pf-illustration-dot" cx="45" cy="117" r="3" />
        <circle className="pf-illustration-dot" cx="110" cy="105" r="3" />
      </>;
      break;
    case 'service-mobile':
      drawing = <>
        <g transform="rotate(12 125 72)">
          <rect className="pf-illustration-panel" x="107" y="28" width="42" height="94" rx="10" />
          <path className="pf-illustration-line" d="M117 48h22m-22 11h16m-16 35h22" />
        </g>
        <g transform="rotate(-9 81 72)">
          <rect className="pf-illustration-highlight" x="52" y="18" width="58" height="109" rx="13" />
          <path className="pf-illustration-strong" d="M75 27h12" />
          <rect className="pf-illustration-inset" x="62" y="42" width="38" height="28" rx="5" />
          <path className="pf-illustration-strong" d="M63 82h26m-26 9h18m-18 9h24m-12 17h13" />
        </g>
        <path className="pf-illustration-line" d="M150 19v14m-7-7h14" />
        <circle className="pf-illustration-dot" cx="35" cy="100" r="3" />
      </>;
      break;
    case 'service-websites':
      drawing = <>
        <g transform="rotate(-6 91 71)">
          <rect className="pf-illustration-panel" x="24" y="32" width="128" height="79" rx="10" />
          <path className="pf-illustration-line" d="M24 49h128" />
          <circle className="pf-illustration-dot" cx="35" cy="41" r="2" />
          <circle className="pf-illustration-dot" cx="42" cy="41" r="2" />
          <circle className="pf-illustration-dot" cx="49" cy="41" r="2" />
          <rect className="pf-illustration-highlight" x="36" y="60" width="51" height="34" rx="5" />
          <path className="pf-illustration-line" d="M98 65h35m-35 9h31m-31 9h24m-24 9h15" />
        </g>
        <g transform="rotate(9 145 99)">
          <rect className="pf-illustration-highlight" x="130" y="72" width="31" height="54" rx="6" />
          <path className="pf-illustration-strong" d="M137 85h17m-17 8h14m-14 8h17m-17 15h17" />
        </g>
      </>;
      break;
    default:
      drawing = <>
        <path className="pf-illustration-wire" d="M44 67v39h45m57-40v40h-37" />
        <rect className="pf-illustration-panel" x="25" y="26" width="140" height="63" rx="10" />
        <path className="pf-illustration-line" d="M25 42h140m-101 0v47m11-34h37m-37 24h75" />
        <path className="pf-illustration-line" d="M36 54h16m-16 10h13m-13 10h16m73-4 8-9 7 4 10-12" />
        <rect className="pf-illustration-highlight" x="77" y="96" width="36" height="24" rx="6" />
        <path className="pf-illustration-strong" d="M86 104h18m-18 7h13" />
        <circle className="pf-illustration-dot" cx="44" cy="106" r="3" />
        <circle className="pf-illustration-dot" cx="146" cy="106" r="3" />
      </>;
  }

  return (
    <div className="pf-service-visual" aria-hidden="true">
      <svg className="pf-service-diagram" viewBox="0 0 192 144" fill="none" strokeLinecap="round" strokeLinejoin="round" focusable="false">
        {drawing}
      </svg>
    </div>
  );
}
