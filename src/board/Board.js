import React, { useState, memo, useEffect } from "react";
import Flat from "./Flat/Flat";
import BoardElement from "./BoardElement";
import axios from "axios";
import { type } from "@testing-library/user-event/dist/type";

const Board = (data) => {
  const [asideData, setAsideData] = useState();
  const [asideObject, setAsideObject] = useState();
  const [asideAd, setAsideAd] = useState();
  const [showDetails, setShowDetails] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [template, setTemplate] = useState();
  const [typeValues, setTypeValues] = useState();

  // Static data
  const token = "a69fc66c-05fe-4161-80fa-278c400f3160";
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const [asideBody, setAsideBody] = useState({
    id: "",
  });

  const handleTemplate = (e) => {
    setAsideObject({ ...asideObject, description: template });
  };

  const handleDescription = (e) => {
    setAsideObject({ ...asideObject, description: e });
  };

  const handlePrice = (e, i) => {
    const updatedPrices = [...asideObject.prices];
    updatedPrices[i] = {
      ...updatedPrices[i],
      price: e,
    };

    setAsideObject({
      ...asideObject,
      prices: updatedPrices,
    });
  };

  const handleCost = (e, i) => {
    const updatedPrices = [...asideObject.prices];
    updatedPrices[i] = {
      ...updatedPrices[i],
      cost: e,
    };

    setAsideObject({
      ...asideObject,
      prices: updatedPrices,
    });
  };

  const handleTypeOfPrice = (e, i) => {
    const updatedPrices = [...asideObject.prices];
    updatedPrices[i] = {
      ...updatedPrices[i],
      type_of_price: e.target.id,
      type_of_price_name: e.target.innerHTML,
    };
    setAsideObject({
      ...asideObject,
      prices: updatedPrices,
    });
  };

  // Post template with aside_save
  const postTemplate = async () => {
    try {
      // Await var idi
      await axios.post(
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_save",
        {
          id: asideBody.id,
          data: [
            {
              field: "description",
              value: asideObject.description,
            },
          ],
        },
        { headers },
      );
    } catch (error) {
      console.log(error);
    }
  };

  // Post prices with aside_save
  const postPrices = async (e) => {
    try {
      axios.post(
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_save",
        {
          id: asideBody.id,
          data: [
            {
              field: "prices",
              value: asideObject.prices,
            },
          ],
        },
        { headers },
      );
    } catch (error) {
      alert(error);
    }
  };

  // POST requests
  useEffect(() => {
    const fetchData = async () => {
      const postApiUrls = [
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside",
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_object",
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_ad",
        "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_get_description",
      ];
      try {
        const postRequests = postApiUrls.map((url) =>
          axios.post(url, asideBody, { headers }),
        );
        const postResponses = await Promise.all(postRequests);
        const [asideData, asideObject, asideAd, asideTemplate] = postResponses;
        setAsideData(asideData.data);
        setAsideObject(asideObject.data);
        setAsideAd(asideAd.data);
        setTemplate(asideTemplate.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    const fetchValues = async () => {
      try {
        // Await var idi
        const types = await axios.post(
          "https://prog1.4dev.app/api/hs/restapi_v1/chess/get_values",
          {
            field: "type_of_price",
          },
          { headers },
        );
        setTypeValues(types.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
    fetchValues();
  }, [asideBody]);

  return (
    <div className="board">
      <div className="full-board d-flex">
        <div className="board-elements d-flex">
          <div className="board_right-side">
            <div className="board-coefficients d-flex"></div>
            <div className="board-flats">
              {data.cards?.map((flat, i) => (
                <div
                  className={
                    data.selectedId === "Шахматка"
                      ? "flat_column flat_column-shahmatka d-flex"
                      : "flat_column d-flex"
                  }
                >
                  {!data.panel && (
                    <div
                      className="board-flats_num d-flex"
                      style={
                        data.selectedId === "Плитка" ||
                        data.selectedId === "Плитка+"
                          ? {
                              gridTemplateColumns:
                                "repeat(auto-fill, minmax(50px, 1fr))",
                            }
                          : {}
                      }
                    >
                      {data.cards?.map(
                        (num, index) =>
                          index === i &&
                          index + 1 <= data.max_floor &&
                          data.cards.length >= data.min_floor && (
                            <div
                              key={index}
                              id={index}
                              className="d-flex column j-center"
                              style={
                                data.selectedId === "Плитка" ||
                                data.selectedId === "Плитка+"
                                  ? { alignItems: "center" }
                                  : {}
                              }
                            >
                              <div className="flat-num d-flex j-center a-center">
                                {data.max_floor - index}
                              </div>
                              {data.selectedId === "Шахматка"
                                ? data.column_names?.map((name, number) => (
                                    <div
                                      className="w-full flat_label label_style"
                                      key={name + i}
                                    >
                                      {name}
                                    </div>
                                  ))
                                : null}
                            </div>
                          ),
                      )}
                    </div>
                  )}
                  <div className="d-flex column">
                    <div className="d-flex column">
                      {data.selectedId === "Шахматка" ? (
                        <div className="d-flex flat_column">
                          {i === 0 && (
                            <>
                              {data.coefficients?.map((coefficient) => (
                                <div className="d-flex">
                                  <div className="coefficient d-flex column a-center j-center">
                                    <div className="coef_value">
                                      {coefficient.value}
                                    </div>
                                    <div className="coef_cost">
                                      {coefficient.base_cost}
                                    </div>
                                  </div>
                                </div>
                              ))}
                              <div className="coefficient d-flex column a-center j-center">
                                <div className="coef_label">Всего:</div>
                                <div className="coef_label">
                                  {data.total_coefficient}
                                </div>
                                <div className="coef_label">
                                  {data.total_base_cost}
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      ) : i === 0 ? (
                        <p style={{ paddingBottom: 20 }}>
                          Секция {data.section}
                        </p>
                      ) : null}
                      <div className="flat_column d-flex">
                        {flat?.map(
                          (elem, i) =>
                            i + 1 <= data.max_on_floor && (
                              <Flat
                                key={i}
                                selectedId={data.selectedId}
                                setAsideBody={setAsideBody}
                                coloredBg={data.coloredBg}
                                {...elem}
                                onClick={(e) => {
                                  setShowDetails(true);
                                }}
                              />
                            ),
                        )}
                        {(data.showTotal && data.selectedId === "Плитка") ||
                          (data.selectedId === "Плитка+" ? null : (
                            <div className="total_elem d-flex column a-center j-center">
                              {data.totals.horizontal &&
                                data.totals.horizontal?.map(
                                  (elem, index) =>
                                    index === i &&
                                    index + 1 <= data.max_floor &&
                                    data.cards.length >= data.min_floor &&
                                    elem?.map((e) => (
                                      <div
                                        key={index}
                                        id={index}
                                        className="d-flex column j-center"
                                      >
                                        <div
                                          className="w-full flat_label"
                                          key={e}
                                        >
                                          {e}
                                        </div>
                                      </div>
                                    )),
                                )}
                            </div>
                          ))}
                      </div>
                    </div>
                    {data.selectedId === "Плитка" ||
                    data.selectedId === "Плитка+" ? null : (
                      <div className="total_verticals d-flex">
                        {i + 1 === data.max_floor &&
                          data.totals?.vertical?.map((elem) => (
                            <div className="vertical d-flex column a-center j-center">
                              {elem.map((e) => (
                                <div>{e}</div>
                              ))}
                            </div>
                          ))}
                        {i + 1 === data.max_floor && (
                          <div className="vertical d-flex column a-center j-center">
                            {data.totals?.overall?.map((elem) => (
                              <div>{elem}</div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {showDetails && (
        <BoardElement
          handlePrice={handlePrice}
          handleCost={handleCost}
          handleTypeOfPrice={handleTypeOfPrice}
          postPrices={postPrices}
          typeValues={typeValues}
          handleTemplate={handleTemplate}
          handleDescription={handleDescription}
          postTemplate={postTemplate}
          setShowDetails={setShowDetails}
          setAsideBody={setAsideBody}
          setAsideData={setAsideData}
          setAsideObject={setAsideObject}
          setAsideAd={setAsideAd}
          isActive={activeTab}
          onClick={setActiveTab}
          id={asideBody.id}
          {...asideData}
          {...asideObject}
          {...asideAd}
        />
      )}
      <button
        style={data.panel ? { transform: "rotate(180deg)" } : {}}
        className="hide_sidePanel"
        onClick={() => data.handleTitleNames()}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="44"
          height="44"
          viewBox="0 0 44 44"
          fill="none"
        >
          <rect
            x="5.91423"
            y="5.91423"
            width="32.1714"
            height="32.1714"
            rx="16.0857"
            fill="#F8F8F9"
            stroke="#41A5EE"
            stroke-width="2.4"
          />
          <path
            d="M17.2404 22L26.3553 13.0614C26.8754 12.5512 26.8243 11.7689 26.241 11.314C25.6577 10.859 24.7631 10.9038 24.2429 11.4139L14.6614 20.8102C13.97 21.4882 13.97 22.5118 14.6614 23.1898L24.2429 32.5861C24.7631 33.0962 25.6577 33.141 26.241 32.686C26.8243 32.2311 26.8754 31.4488 26.3553 30.9386L17.2404 22Z"
            fill="#41A5EE"
          />
        </svg>
      </button>
    </div>
  );
};

export default memo(Board);
