import React, { useState, memo, useEffect } from "react";
import Flat from "./Flat/Flat";
import BoardElement from "./BoardElement";
import axios from "axios";

const Board = ({ section, selectedId, max_floor, min_floor, max_on_floor, cards, column_names, coefficients, total_coefficient, total_base_cost, totals }) => {
  const [asideData, setAsideData] = useState();
  const [asideObject, setAsideObject] = useState();
  const [asideAd, setAsideAd] = useState();
  const [showDetails, setShowDetails] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [panel, hidePanel] = useState(false)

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

  console.log(numbers)
  return (
    <div className="board">
      <div className="full-board d-flex">
        <div className="board-elements d-flex">
          <div className="board_right-side">
            <div className="board-coefficients d-flex">
            </div>
            <div className="board-flats">
              {cards?.map((flat, i) =>
                <div className="flat_column d-flex">
                  {!panel &&
                    <div className="board-flats_num d-flex" style={selectedId === "Плитка" || selectedId === "Плитка+" ? { gridTemplateColumns: "repeat(auto-fill, minmax(50px, 1fr))" } : {}}>
                      {cards?.map((num, index) => (
                        index === i && index + 1 <= max_floor && cards.length >= min_floor &&
                        <div key={index} id={index} className="d-flex column j-center" style={selectedId === "Плитка" || selectedId === "Плитка+" ? { alignItems: "center" } : {}}>
                          <div className="flat-num d-flex j-center a-center">{max_floor - index}</div>
                          {selectedId === "Шахматка" ? column_names?.map((name, number) => (<div className="w-full flat_label" key={name + i}>{name}</div>)) : null}
                        </div>
                      ))}
                    </div>
                  }
                  <div className="d-flex column">
                    <div className="d-flex column">
                      {
                        selectedId === "Шахматка" ?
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
                          : i === 0 ?
                            <p style={{ paddingBottom: 20 }}>Секция {section}</p>
                            : null
                      }
                      <div className="flat_column d-flex">
                        {flat?.map((elem, i) => i + 1 <= max_on_floor && <Flat key={i} selectedId={selectedId} {...elem} onClick={() => { setShowDetails(true); }} />)}
                        {selectedId !== "Плитка" || selectedId !== "Плитка+" &&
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
                        }
                      </div>
                    </div>
                    {selectedId === "Плитка" || selectedId === "Плитка+" ? null :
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
                    }
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </div>
      {showDetails && <BoardElement setShowDetails={setShowDetails} isActive={activeTab} onClick={setActiveTab} {...asideData} {...asideObject} {...asideAd} />}
      <button className="hide_sidePanel" onClick={() => hidePanel(!panel)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44" fill="none">
          <rect x="5.91423" y="5.91423" width="32.1714" height="32.1714" rx="16.0857" fill="#F8F8F9" stroke="#41A5EE" stroke-width="2.4" />
          <path d="M17.2404 22L26.3553 13.0614C26.8754 12.5512 26.8243 11.7689 26.241 11.314C25.6577 10.859 24.7631 10.9038 24.2429 11.4139L14.6614 20.8102C13.97 21.4882 13.97 22.5118 14.6614 23.1898L24.2429 32.5861C24.7631 33.0962 25.6577 33.141 26.241 32.686C26.8243 32.2311 26.8754 31.4488 26.3553 30.9386L17.2404 22Z" fill="#41A5EE" />
        </svg>
      </button>
    </div >
  );
};

export default memo(Board);
