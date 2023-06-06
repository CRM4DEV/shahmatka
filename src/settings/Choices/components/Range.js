import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { faTimes } from "@fortawesome/free-solid-svg-icons";

const Range = (props) => {
    console.log(props)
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
            <form
                className={
                    select && !selectedValue
                        ? "selectAction-options"
                        : "selectAction-options d-none"
                }
                style={{ padding: "20px 16px 10px", width: 332 }}
            >
                <input type="range" style={{ width: "100%" }} min={props.min} max={props.max} />
                <div className="d-flex" style={{ gridGap: "8px" }}>
                    <div className="range_num range_min">
                        от {props.min}
                    </div>
                    <div className="range_num range_max">
                        до {props.max}
                    </div>
                </div>
                <button className="applyRange">Применить</button>
            </form >
        </div >
    );
};

export default Range;
