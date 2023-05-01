import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { faTimes } from "@fortawesome/free-solid-svg-icons";

const Select = (props) => {
    const [select, setSelect] = useState(false);
    const [selectedId, setSelectedId] = useState("");
    const [selectedValue, setSelectedValue] = useState("");

    const handleClick = (e) => {
        setSelectedValue(e);
        setSelectedId(e);
    };

    useEffect(() => {
        props.types?.map((type) =>
            type === props.type ? setSelectedId(type) : null
        );

        props.types?.map((type) =>
            type === props.type ? setSelectedValue(type) : null
        );
    }, [props]);

    return (
        <div className="selectAction selectAction2">
            <div
                id={selectedId}
                className={
                    selectedValue
                        ? "selectAction-main flex a-center selected-bg"
                        : "selectAction-main flex a-center"
                }
                onClick={() => {
                    setSelect(!select);
                }}
            >
                <p>{props.selected}</p>
                <p>
                    {selectedValue ? " :" : null} {selectedValue}
                </p>
                {selectedValue ? (
                    <FontAwesomeIcon
                        icon={faTimes}
                        className="downIcon"
                        onClick={() => {
                            setSelectedValue();
                            setSelectedId("");
                        }}
                    />
                ) : (
                    <FontAwesomeIcon
                        icon={select ? faAngleUp : faAngleDown}
                        className="downIcon"
                    />
                )}
            </div>
            <div
                className={
                    select && !selectedValue
                        ? "selectAction-options"
                        : "selectAction-options d-none"
                }
            >
                {props.types?.map((type) => (
                    <div
                        key={type.value}
                        className="selectAction-option"
                        onClick={() => handleClick(type.label)}
                        value={type.value}
                    >
                        <p>{type.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Select;
