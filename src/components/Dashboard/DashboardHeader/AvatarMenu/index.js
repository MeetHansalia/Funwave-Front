"use client";

import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { logout } from "@/app/actions/auth";
import { HEADER_AVATAR_MENU_TEXT } from "@/utils/variables";
import { setSectionOpen, setSelectedOption } from "@/redux/Sidebar/slice";
import {
  avatarMenuClassNames as classNames,
  avatarMenuCss,
  avatarMenuStyles as styles,
} from "./style";

const AvatarMenu = ({ initials = "FW", name = "", email = "" }) => {
  const dispatch = useDispatch();
  const wrapRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!wrapRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleSettings = () => {
    setIsOpen(false);
    dispatch(setSectionOpen({ sectionId: "system", open: true }));
    dispatch(setSelectedOption("settings"));
  };

  return (
    <div className={classNames.wrap} style={styles.wrap} ref={wrapRef}>
      <style>{avatarMenuCss}</style>

      <button
        type="button"
        className={classNames.trigger}
        title={email || name || HEADER_AVATAR_MENU_TEXT.openMenu}
        aria-label={HEADER_AVATAR_MENU_TEXT.openMenu}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {initials}
      </button>

      {isOpen ? (
        <div className={classNames.menu} style={styles.menu} role="menu">
          <button
            type="button"
            role="menuitem"
            className={classNames.item}
            onClick={handleSettings}
          >
            {HEADER_AVATAR_MENU_TEXT.settings}
          </button>

          <form action={logout} style={styles.signOutForm}>
            <button type="submit" role="menuitem" className={classNames.item}>
              {HEADER_AVATAR_MENU_TEXT.signOut}
            </button>
          </form>
        </div>
      ) : null}
    </div>
  );
};

export default AvatarMenu;
