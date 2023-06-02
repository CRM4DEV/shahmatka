import React, { useState, memo, useEffect } from "react";
import Flat from "../board/Flat/Flat";
import BoardElement from "../board/BoardElement";
import axios from "axios";

const Board = ({ selectedId, max_floor, min_floor, max_on_floor, cards, column_names, coefficients, total_coefficient, total_base_cost, totals }) => {
    const [asideData, setAsideData] = useState();
    const [asideObject, setAsideObject] = useState();
    const [asideAd, setAsideAd] = useState();
    const [showDetails, setShowDetails] = useState(false);
    const [activeTab, setActiveTab] = useState(0);

    // Static data
    const token = "a69fc66c-05fe-4161-80fa-278c400f3160";
    const asideBody = { id: "bda7c09b-bc53-11ea-a221-00155d000d0b" };
    const headers = {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
    };

    // POST requests
    useEffect(() => {
        const fetchData = async () => {
            try {
                // ASIDE POST REQUEST
                const asideResponse = await axios.post(
                    "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside",
                    asideBody,
                    { headers }
                );
                setAsideData(asideResponse.data);

                // ASIDE_OBJECT POST REQUEST
                const asideObjectResponse = await axios.post(
                    "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_object",
                    asideBody,
                    { headers }
                );
                setAsideObject(asideObjectResponse.data);

                // ASIDE_AD POST REQUEST
                const asideAdResponse = await axios.post(
                    "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_ad",
                    asideBody,
                    { headers }
                );
                setAsideAd(asideAdResponse.data);
            } catch (error) {
                console.log(error);
            }
        };

        fetchData();
    }, []);

    console.log(selectedId)
    return (
        <div className="board">
            <div className="full-board d-flex">
                <div className="board-elements d-flex">
                    <div className="board_right-side">
                        <div className="board-coefficients d-flex">
                        </div>
                        <div className="board-flats">
                            {cards && cards?.map((flat, i) =>
                                <div className="flat_column d-flex">
                                    <div className="board-flats_num d-flex">
                                        {cards &&
                                            cards?.map((num, index) => (
                                                index === i && index + 1 <= max_floor && cards.length >= min_floor &&
                                                <div key={index} id={index} className="d-flex column j-center">
                                                    <div className="flat-num d-flex j-center a-center">{index + 1}</div>
                                                    {column_names?.map((name) => (<div className="w-full flat_label" key={name}>{name}</div>))}
                                                </div>
                                            ))}
                                    </div>
                                    <div className="d-flex column">
                                        <div className="d-flex column">
                                            <div className="d-flex flat_column">
                                                {i === 0 &&
                                                    <>
                                                        {coefficients?.map((coefficient) =>
                                                            <div className="d-flex">
                                                                <div className="coefficient d-flex column a-center j-center">
                                                                    <div className="coef_value">{coefficient.value}</div>
                                                                    <div className="coef_cost">{coefficient.base_cost}</div>
                                                                </div>
                                                            </div>
                                                        )}
                                                        <div className="coefficient d-flex column a-center j-center">
                                                            <div className="coef_label">Всего:</div>
                                                            <div className="coef_label">{total_coefficient}</div>
                                                            <div className="coef_label">{total_base_cost}</div>
                                                        </div>
                                                    </>
                                                }
                                            </div>
                                            <div className="flat_column d-flex">
                                                {flat?.map((elem, i) => i + 1 <= max_on_floor && <Flat key={i} {...elem} onClick={() => { setShowDetails(true); }} />)}
                                                <div className="total_elem d-flex column a-center j-center">
                                                    {totals.horizontal &&
                                                        totals.horizontal?.map((elem, index) => (
                                                            index === i && index + 1 <= max_floor && cards.length >= min_floor &&
                                                            elem?.map((e) =>
                                                                <div key={index} id={index} className="d-flex column j-center">
                                                                    <div className="w-full flat_label" key={e}>{e}</div>
                                                                </div>
                                                            )
                                                        ))}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="total_verticals d-flex">
                                            {i + 1 === max_floor &&
                                                totals?.vertical?.map((elem) =>
                                                    <div className="vertical d-flex column a-center j-center">
                                                        {elem.map((e) => <div>{e}</div>)}
                                                    </div>
                                                )}
                                            {i + 1 === max_floor &&
                                                <div className="vertical d-flex column a-center j-center">
                                                    {totals?.overall?.map((elem) =>
                                                        <div>{elem}</div>
                                                    )}
                                                </div>
                                            }
                                        </div>
                                    </div>
                                </div>)}
                        </div>
                    </div>
                </div>
            </div>
            {showDetails && <BoardElement setShowDetails={setShowDetails} isActive={activeTab} onClick={setActiveTab} {...asideData} {...asideObject} {...asideAd} />}
        </div >
    );
};

export default memo(Board);
