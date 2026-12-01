// @ts-nocheck
export default function SkillCard({ nama, level }) {
  return (
    <div className="skill-item">
      <h3>{nama}</h3>
      <span>Level: {level}</span>
    </div>
  );
}