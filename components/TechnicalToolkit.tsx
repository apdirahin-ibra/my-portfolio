import React, { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { BrainCircuit, Braces, Cloud, Code2, Database, GitBranch, Layers3, Network, ShieldCheck, Terminal } from 'lucide-react';
import type { SkillGroup } from '../types';

const groupIcons = new Map([
  ['skill-web', Code2],
  ['skill-backend', Database],
  ['skill-ai', BrainCircuit],
  ['skill-it', Network],
]);

function getSkillIcon(skill: string) {
  const name = skill.toLowerCase();
  if (/postgres|database|mysql|sqlite|mongo|cloudflare d1/.test(name)) return Database;
  if (/^git\b/.test(name)) return GitBranch;
  if (/cybersecurity|security/.test(name)) return ShieldCheck;
  if (/cloud|aws|azure|pages functions/.test(name)) return Cloud;
  if (/linux|administration|terminal/.test(name)) return Terminal;
  if (/network|technical support/.test(name)) return Network;
  if (/tensorflow|pytorch|scikit|nlp|language processing|vision|generative|learning/.test(name)) return BrainCircuit;
  if (/typescript|javascript|python|php|rest api|html|node\.js/.test(name)) return Braces;
  return Layers3;
}

export default function TechnicalToolkit({ groups }: { groups: SkillGroup[] }) {
  const baseId = useId();
  const selectedRef = useRef<Array<HTMLButtonElement | null>>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (groups.length === 0) return null;
  const selectedIndex = Math.max(0, groups.findIndex((group) => group.id === selectedId));

  const handleKeys = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number;
    switch (event.key) {
      case 'ArrowDown': next = (index + 1) % groups.length; break;
      case 'ArrowUp': next = (index - 1 + groups.length) % groups.length; break;
      case 'Home': next = 0; break;
      case 'End': next = groups.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelectedId(groups[next].id);
    selectedRef.current[next]?.focus();
  };

  return (
    <section className="pf-wrap pf-section" id="expertise" aria-labelledby={`${baseId}-heading`}>
      <header className="pf-toolkit-heading">
        <div>
          <p className="pf-section-label"><span />Technical toolkit</p>
          <h2 id={`${baseId}-heading`}>Tools for <em>real work.</em></h2>
        </div>
        <p>Explore the languages, frameworks, and systems I use to build and deliver software.</p>
      </header>

      <div className="pf-toolkit">
        <div className="pf-toolkit-rail">
          <p>Explore the stack</p>
          <div className="pf-toolkit-tabs" role="tablist" aria-label="Technical areas" aria-orientation="vertical">
            {groups.map((group, index) => {
              const Icon = groupIcons.get(group.id) || Layers3;
              const selected = selectedIndex === index;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${index}`}
                  aria-controls={`${baseId}-panel-${index}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  ref={(button) => { selectedRef.current[index] = button; }}
                  onClick={() => setSelectedId(group.id)}
                  onKeyDown={(event) => handleKeys(event, index)}
                >
                  <span className="pf-toolkit-tab-icon"><Icon aria-hidden="true" /></span>
                  <span>{group.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {groups.map((group, index) => {
          const skills = Array.from(new Set(group.skills.map((skill) => skill.trim()).filter(Boolean)));
          const Icon = groupIcons.get(group.id) || Layers3;

          return (
            <div
              key={group.id}
              className="pf-toolkit-panel"
              role="tabpanel"
              id={`${baseId}-panel-${index}`}
              aria-labelledby={`${baseId}-tab-${index}`}
              tabIndex={0}
              hidden={selectedIndex !== index}
            >
              <div className="pf-toolkit-panel-head">
                <div>
                  <span className="pf-toolkit-meta">Skills &amp; technologies</span>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>
                <Icon className="pf-toolkit-watermark" aria-hidden="true" />
              </div>
              {skills.length > 0 ? (
                <ul className="pf-toolkit-skills">
                  {skills.map((skill) => {
                    const SkillIcon = getSkillIcon(skill);
                    return <li key={skill}><SkillIcon aria-hidden="true" /><span>{skill}</span></li>;
                  })}
                </ul>
              ) : <p className="pf-toolkit-empty">No skills listed for this area yet.</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
