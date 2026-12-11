"use client";

import { useDispatch } from "react-redux";
import { setSelectedOption } from "@/redux/Sidebar/slice";
import { HR_TEAMS } from "@/utils/staticData";
import { teamClassNames as classNames, teamCss } from "./style";

const TeamCard = () => {
  const dispatch = useDispatch();

  return (
    <section className={classNames.card} aria-labelledby="hr-team-title">
      <style>{teamCss}</style>

      <header className={classNames.header}>
        <h2 id="hr-team-title" className={classNames.title}>
          Team
        </h2>
        <button
          type="button"
          className={classNames.viewAllBtn}
          onClick={() => dispatch(setSelectedOption("hr-employee"))}
        >
          View All
        </button>
      </header>

      <ul className={classNames.list}>
        {HR_TEAMS.map((team) => (
          <li key={team.id} className={classNames.row}>
            <div className={classNames.meta}>
              <p className={classNames.name}>{team.name}</p>
              <p className={classNames.members}>
                Member <span className={classNames.count}>{team.count}</span>
              </p>
            </div>

            <div className={classNames.avatarStack} aria-hidden="true">
              {team.members.map((initials, index) => (
                <span key={`${team.id}-${index}`} className={classNames.avatar}>
                  {initials}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default TeamCard;
