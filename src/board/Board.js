import React, { useState, memo, useEffect } from "react";
import Flat from "./Flat/Flat";
import BoardElement from "./BoardElement";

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

  // POST requests
  // const fetchData = async (e) => {
  //   console.log(e);
  //   const postApiUrls = [
  //     "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside",
  //     "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_object",
  //     "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_ad",
  //     "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_get_description",
  //   ];
  //   try {
  //     const postRequests = postApiUrls.map((url) =>
  //       axios.post(url, e, { headers }),
  //     );
  //     const postResponses = await Promise.all(postRequests);
  //     const [asideData, asideObject, asideAd, asideTemplate] = postResponses;
  //     setAsideData(asideData.data);
  //     setAsideObject(asideObject.data);
  //     setAsideAd(asideAd.data);
  //     setTemplate(asideTemplate.data.data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // const fetchValues = async (e) => {
  //   try {
  //     // Await var idi
  //     const types = await axios.post(
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/get_values",
  //       {
  //         field: "type_of_price",
  //       },
  //       { headers },
  //     );
  //     setTypeValues(types.data.data);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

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
  // const postTemplate = async () => {
  //   try {
  //     // Await var idi
  //     await axios.post(
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_save",
  //       {
  //         id: asideBody.id,
  //         data: [
  //           {
  //             field: "description",
  //             value: asideObject.description,
  //           },
  //         ],
  //       },
  //       { headers },
  //     );
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  // Post prices with aside_save
  // const postPrices = async (e) => {
  //   try {
  //     axios.post(
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/aside_save",
  //       {
  //         id: asideBody.id,
  //         data: [
  //           {
  //             field: "prices",
  //             value: asideObject.prices,
  //           },
  //         ],
  //       },
  //       { headers },
  //     );
  //   } catch (error) {
  //     alert(error);
  //   }
  // };
  return (
    <div className="board">
      <div className="full-board d-flex">
        <div className="board-elements d-flex">
          <div className="board_right-side">
            <div className="board-coefficients d-flex"></div>
            <div className="board-flats">
              {data?.cards?.objects[0]?.cards?.map((flat, i) => (
                <div
                  className={
                    data.settings.type === "Шахматка"
                      ? "flat_column flat_column-shahmatka d-flex"
                      : "flat_column d-flex"
                  }
                  style={!data?.settings?.show_card_names ? { alignItems: "center" } : {}}
                >
                  <div
                    className={data?.settings?.show_card_names ? "board-flats_num d-flex" : ""}
                    style={
                      data.settings.type === "Плитка" ||
                      data.settings.type === "Плитка+"
                        ? {
                            gridTemplateColumns:
                              "repeat(auto-fill, minmax(50px, 1fr))",
                          }
                        : {}
                    }
                  >
                    {data?.cards?.objects[0]?.cards?.map(
                      (num, index) =>
                        index === i &&
                        index + 1 <= data?.cards?.objects[0].max_floor &&
                        data?.cards?.objects[0]?.cards?.length >= data?.cards?.objects[0].min_floor && (
                          <div
                            key={index}
                            id={index}
                            className="d-flex column j-center"
                            style={
                              data.settings.type === "Плитка" ||
                              data.settings.type === "Плитка+"
                                ? { alignItems: "center" }
                                : {}
                            }
                          >
                            <div className="flat-num d-flex j-center a-center">
                              {data?.cards?.objects[0].max_floor - index}
                            </div>
                            {data.settings.type === "Шахматка"
                              ? data?.cards?.objects[0]?.column_names?.map((name, number) => (
                                  <div
                                    className={data?.settings?.show_card_names ? "w-full flat_label label_style" : "hideCardNames"}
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
                  <div className="d-flex column">
                    <div className="d-flex column">
                      {data?.settings.type === "Шахматка" ? (
                        <div className="d-flex flat_column">
                          {i === 0 && (
                            <>
                              {data?.cards?.objects[0]?.coefficients?.map((coefficient) => (
                                <div className="d-flex">
                                  <div className="coefficient d-flex column a-center j-center">
                                    <div className="coef_value">
                                      {coefficient?.value}
                                    </div>
                                    <div className="coef_cost">
                                      {coefficient?.base_cost}
                                    </div>
                                  </div>
                                </div>
                              ))}
                              <div className="coefficient d-flex column a-center j-center">
                                <div className="coef_label">Всего:</div>
                                <div className="coef_label">
                                  {data?.cards?.objects[0]?.total_coefficient}
                                </div>
                                <div className="coef_label">
                                  {data?.cards?.objects[0]?.total_base_cost}
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      ) : i === 0 ? (
                        <p style={{ paddingBottom: 20 }}>
                          Секция {data.section.name}
                        </p>
                      ) : null}
                      <div className="flat_column d-flex">
                        {flat?.map(
                          (elem, i) =>
                            i + 1 <= data?.cards?.objects[0].max_on_floor && (
                              <Flat
                                key={i}
                                legend={data.legend}
                                selectedId={data.settings.type}
                                setAsideBody={setAsideBody}
                                coloredBg={data?.settings?.colored_background}
                                // fetchData={fetchData}
                                // fetchValues={fetchValues}
                                currentStatus={data?.filters?.status}
                                minArea={data?.filters?.total_area_max}
                                maxArea={data?.filters?.total_area_min}
                                minCost={data?.filters?.cost_min}
                                maxCost={data?.filters?.cost_max}
                                rooms={data.rooms}
                                setShowDetails={setShowDetails}
                                {...elem}
                              />
                            ),
                        )}
                        {(data?.settings?.show_total && data.settings.type === "Плитка") ||
                          (data.settings.type === "Плитка+" ? null : (
                            <div className="total_elem d-flex column a-center">
                              {data.cards.objects[0].totals.horizontal &&
                                data.cards.objects[0].totals.horizontal?.map(
                                  (elem, index) =>
                                    index === i &&
                                    index + 1 <= data?.cards?.objects[0].max_floor &&
                                    data?.cards?.objects[0]?.cards?.length >= data?.cards?.objects[0].min_floor &&
                                    elem?.map((e) => (
                                      <div
                                        key={index}
                                        id={index}
                                        className="d-flex column j-center"
                                      >
                                        <div
                                          className="w-full flat_label h-20"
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
                    {data.settings.type === "Плитка" ||
                    data.settings.type === "Плитка+" ? null : (
                      <div className="total_verticals d-flex">
                        {i + 1 === data?.cards?.objects[0]?.max_floor &&
                          data?.cards?.objects[0]?.totals?.vertical?.map((elem) => (
                            <div className="vertical d-flex column a-center j-center">
                              {elem.map((e) => (
                                <div>{e}</div>
                              ))}
                            </div>
                          ))}
                        {i + 1 === data?.cards?.objects[0]?.max_floor && (
                          <div className="vertical d-flex column a-center j-center">
                            {data?.cards?.objects[0]?.totals?.overall?.map((elem) => (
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
        <BoardElement
          side={data?.aside}
          object={data?.aside_object}
          ad={data?.aside_ad}
          handlePrice={handlePrice}
          handleCost={handleCost}
          handleTypeOfPrice={handleTypeOfPrice}
          // postPrices={postPrices}
          typeValues={typeValues}
          handleTemplate={handleTemplate}
          handleDescription={handleDescription}
          // postTemplate={postTemplate}
          showDetails={showDetails}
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
      <button
        style={data?.settings?.show_card_names ? { transform: "rotate(180deg)" } : {}}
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
