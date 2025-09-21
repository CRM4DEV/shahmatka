import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faAngleUp } from "@fortawesome/free-solid-svg-icons";

const SelectCheckbox = (props) => {
  const [select, setSelect] = useState(false);
  const [selectedId, setSelectedId] = useState([]);
  const [selectedValue, setSelectedValue] = useState([]);
  const optionsRef = useRef(null);

  useEffect(() => {
    setSelectedId(
      props?.types?.filter((t1) =>
        props?.type?.some((t2) => t2?.value === t1?.value)
      )
    );
    setSelectedValue(
      props?.types
        ?.filter((t1) => props?.type?.some((t2) => t2?.label === t1?.label))
        ?.map((element) => element)
        ?.sort()
    );
  }, [props.open]);

  useEffect(() => {
    props?.onClick(selectedId);
  }, [selectedId]);

  const handleAction = (id) => {
    document.action_container = `{"filter_${props?.selected}" :"${id}"}`;
    document.getElementById("action_trigger_main").click();
    console.log(document.action_container);
    return document.action_container;
  };

  const handleRooms = (type) => {
    setSelectedId((prevSelectedIds) =>
      prevSelectedIds?.includes(type)
        ? prevSelectedIds?.filter((id) => id !== type)
        : [...prevSelectedIds, type]
    );
    setSelectedValue((prevSelectedIds) =>
      prevSelectedIds?.includes(type)
        ? prevSelectedIds?.filter((id) => id !== type)
        : [...prevSelectedIds, type]?.sort()
    );
  };

  // Detect when user scrolls to the bottom
  useEffect(() => {
    const checkScroll = () => {
      if (!optionsRef.current) return;
      const element = optionsRef.current;
      if (element.scrollHeight - element.scrollTop === element.clientHeight) {
        document.action_container = `{"action": "scroll_active"}`;
        document.getElementById("action_trigger_main").click();
        console.log(document.action_container);
        return document.action_container;
      }
    };

    if (optionsRef.current) {
      optionsRef.current.addEventListener("scroll", checkScroll);
    }

    return () => {
      if (optionsRef.current) {
        optionsRef.current.removeEventListener("scroll", checkScroll);
      }
    };
  }, []);

  return (
    <div className="selectAction selectAction2">
      <div
        id={selectedId}
        className={
          selectedValue
            ? "selectAction-main flex a-center selected-bg"
            : "selectAction-main flex a-center"
        }
        onClick={() => setSelect(!select)}
      >
        <p>{props.selected}</p>
        <p>
          {selectedId ? " :" : null}{" "}
          {selectedValue
            ?.map((elem) => elem.label)
            ?.sort()
            ?.join(",")
            .slice(0, 3)}
          {selectedValue?.length > 2 ? "..." : ""}
        </p>
        <FontAwesomeIcon
          icon={select ? faAngleDown : faAngleUp}
          className="downIcon"
        />
      </div>
      <div
        ref={optionsRef}
        className={
          select ? "selectAction-options" : "selectAction-options d-none"
        }
        style={{ maxHeight: "350px", overflowY: "auto" }} // Ensure scrolling
      >
        <div className="search_field">
          <input className="select_search" id={`search_input_${props.selected}`} />
          <button
            className="clear_button"
            id={`clear_${props.selected}`}
            onClick={(e) => handleAction(e.target.id)}
          >
            x
          </button>
          <button
            className="search_button"
            style={{ zIndex: "2" }}
            id={`search_${props.selected}`}
            onClick={(e) => handleAction(e.target.id)}
          >
            <img
              style={{ zIndex: 0 }}
              src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhla..."
              alt="Search"
            />
          </button>
        </div>
        {props.types?.map((type) => (
          <div
            key={type.value}
            className="selectAction-option flex a-center j-between"
            value={type.value}
            id={type.value}
          >
            <p>{type.label}</p>
            <input
              type="checkbox"
              checked={selectedId?.includes(type)}
              onClick={() => handleRooms(type)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectCheckbox;
