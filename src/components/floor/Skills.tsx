import { useEffect, useState } from "react";
import { loadOps } from "@/lib/floor/ops";
import { learnFromDecisions, loadBuild, saveBuild, type Skill } from "@/lib/floor/workflows";
import { Button } from "@/components/ui/button";

export function Skills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const data = loadBuild();
    const learned = learnFromDecisions(data.skills, loadOps().decisions);
    if (learned.length !== data.skills.length) saveBuild({ ...data, skills: learned });
    setSkills(learned);
    setOpenId(learned[0]?.id ?? null);
  }, []);

  function accept(skill: Skill) {
    const data = loadBuild();
    const next = data.skills.map((item) => (item.id === skill.id ? { ...item, status: "accepted" as const } : item));
    saveBuild({ ...data, skills: next });
    setSkills(next);
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <div className="border-b border-line px-4 py-4">
        <p className="font-mono text-xs tracking-widest text-mute uppercase">Skills</p>
        <h2 className="mt-1 text-lg font-medium text-pretty">Drafts from what already happened.</h2>
        <p className="mt-2 max-w-2xl text-sm text-pretty text-mute">
          These were taken from the record on this board, not from a live watch of the bots. A draft stays a draft until
          you accept it. Accepting does not install it on a bot.
        </p>
      </div>
      <ul className="flex flex-col">
        {skills.map((skill) => {
          const open = skill.id === openId;
          return (
            <li key={skill.id} className="border-b border-line">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : skill.id)}
                className="flex min-h-11 w-full items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span>
                  <span className="block text-sm font-medium">{skill.name}</span>
                  <span className="mt-1 block text-sm text-pretty text-mute">{skill.does}</span>
                </span>
                <span className="shrink-0 font-mono text-xs tracking-widest text-mute uppercase">
                  {skill.status === "accepted" ? "Accepted" : "Draft"}
                </span>
              </button>
              {open ? (
                <div className="px-4 pb-4">
                  <p className="font-mono text-xs tracking-widest text-mute uppercase">If you accept it</p>
                  <p className="mt-1 text-sm text-pretty text-ink">{skill.effect}</p>
                  <p className="mt-3 font-mono text-xs tracking-widest text-mute uppercase">Learned from</p>
                  <ul className="mt-1 flex flex-col gap-2">
                    {skill.evidence.map((item) => (
                      <li key={`${skill.id}-${item.at}-${item.bot}`} className="text-sm text-pretty text-mute">
                        <span className="text-ink">{item.bot}</span> · {item.at}. {item.what}
                      </li>
                    ))}
                  </ul>
                  {skill.status === "accepted" ? (
                    <p className="mt-3 text-sm text-phosphor">Accepted on this board. Not installed on a bot.</p>
                  ) : (
                    <Button variant="primary" className="mt-3" onClick={() => accept(skill)}>
                      Accept draft
                    </Button>
                  )}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
