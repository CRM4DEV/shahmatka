import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";

const Actions = (props) => {
  const [select, setSelect] = useState(false);
  const [openSubmenuId, setOpenSubmenuId] = useState(null); // Track which submenu is open
  const [openSubmenuId2, setOpenSubmenuId2] = useState(null); // Track which submenu is open

  const handleAction = (id) => {
    document.action_container = `{"action": "${id}"}`;
    document.getElementById("action_trigger_main").click();
    console.log(document.action_container);
    return document.action_container;
  };

  const renderSubmenu = (childrens, parentId) => {
    if (!childrens || childrens.length === 0) return null;

    return (
      <div
        className="submenu_action"
        onMouseEnter={() => setOpenSubmenuId2(parentId)} // Keep submenu open when hovering over it
        onMouseLeave={() => setOpenSubmenuId(null)} // Close submenu when mouse leaves
      >
        {childrens.map((child) => (
          <div key={child.target_id}>
            <button
              className="selectAction-option action_btn flex j-between a-center"
              id={child.target_id}
              onMouseEnter={(e) => {
                e.preventDefault();
                if (child.childrens) {
                  // Toggle submenu for this child
                  setOpenSubmenuId2(
                    openSubmenuId2 === child.target_id ? null : child.target_id
                  );
                } else {
                  handleAction(child.target_id);
                }
              }}
            >
              <p>{child.name}</p>
              {child.childrens && child.childrens.length > 0 && (
                <FontAwesomeIcon
                  icon={
                    openSubmenuId2 === child.target_id ? faAngleUp : faAngleDown
                  }
                  className="submenu-icon"
                />
              )}
              {/* Recursively render submenu if this child is open */}
              {openSubmenuId2 === child.target_id &&
                child.childrens &&
                renderSubmenu(child.childrens, child.target_id)}
            </button>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="selectAction">
      <div
        className="selectAction-main flex a-center"
        onClick={() => {
          setSelect(!select);
        }}
      >
        <p>Действия</p>
        <FontAwesomeIcon
          icon={select ? faAngleUp : faAngleDown}
          className="downIcon"
        />
      </div>
      <div
        className={
          select
            ? "selectAction-options action_options"
            : "selectAction-options hide_options"
        }
      >
        {props.actions?.map((action) => (
          <div key={action.target_id}>
            <button
              className="selectAction-option action_btn flex j-between a-center"
              id={action.target_id}
              onClick={(e) => {
                e.preventDefault();
                if (action.childrens) {
                  // Toggle submenu for this action
                  setOpenSubmenuId(
                    openSubmenuId === action.target_id ? null : action.target_id
                  );
                } else {
                  setSelect(false);
                  handleAction(action.target_id);
                }
              }}
              onMouseEnter={() => setOpenSubmenuId(action.target_id)} // Open submenu on hover
              onMouseLeave={() => setOpenSubmenuId(null)} // Close submenu on mouse leave
            >
              <p>{action.name}</p>
              {action.childrens && action.childrens.length > 0 && (
                <FontAwesomeIcon
                  icon={
                    openSubmenuId === action.target_id ? faAngleUp : faAngleDown
                  }
                  className="submenu-icon"
                />
              )}
              {/* Render submenu if this action is open */}
              {openSubmenuId === action.target_id &&
                action.childrens &&
                renderSubmenu(action.childrens, action.target_id)}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Actions;