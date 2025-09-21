import React, { useState, useEffect, useRef } from "react";
import { KpIcon, Menu, Copy, Pen, Angle, Save, Phone } from "../icons";

const BoardElement = (data) => {
  console.log(data, "boardelement")
  console.log(data.showDetails, "data.showDetails")
  const divRef = useRef(null);
  const tabs = [
    {
      title: "Объект",
      id: 0,
    },
    {
      title: "Реклама",
      id: 1,
    },
    {
      title: "Статистика",
      id: 2,
    },
  ];
  const [click, setClick] = useState(0);
  const [type, setType] = useState();
  const [showDesc, setShowDesc] = useState(true);
  const [editDesc, setEditDesc] = useState(false);
  const [editPrice, setEditPrice] = useState(false);
  const [openAts, setOpenAts] = useState(false);
  const [atsNums, setAtsNums] = useState(["ats1", "ats2", "ats3"]);

  const handleClick = (id) => {
    // Проверяем, доступен ли объект window.external
    if (window.external && typeof window.external.ВнешнееСобытие === "function") {
      window.external.ВнешнееСобытие("КнопкаНажата", id);
    } else {
      console.log("Нажата кнопка с ID:", id);
    }
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (divRef.current && !divRef.current.contains(event.target)) {
        console.log("Clicked outside the div");
        setOpenAts(false);
      }
    }

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [])

  document.setATSFromJSON = (e) => {
    setAtsNums(JSON.parse(e));
  };
  const DataInitialized = !(Object?.keys(data)?.length === 19);

  const toggleTypes = (index) => {
    setClick(click + 1);
    data.prices[index].showType = !data.prices[index].showType;
  };

  return DataInitialized ? (
    <div className="element" style={data.showDetails ? {right: 0} : {right:"-100%"}}>
      <div className="element-overview_info d-flex">
        <div className="element-images">
          {data?.side?.images?.map((img) => (
            <div className="element-img" key={img}>
              <img src={img} alt="" />
            </div>
          ))}
        </div>
        <div className="element-details">
          <div>
            <h6 className="element-name flex j-between">
              {data?.side?.name}
              <button
                style={{ background: "transparent", border: "none" }}
                onClick={() => {
                  data.setShowDetails(false);
                  data.setAsideBody({ id: "" });
                  data.setAsideData();
                  data.setAsideObject();
                  data.setAsideAd();
                }}
              >
                X
              </button>
            </h6>
            <div className="element-status d-flex a-center">
              <h6>Статус:</h6>
              <p>{data?.side?.status}</p>
            </div>
            <div className="element-actions d-flex a-center">
              {data?.side?.buttons?.map((btn) => (
                <button
                  className="element-action"
                  id={btn?.value}
                  key={btn?.value}
                  onClick={() => handleClick(btn?.value)}
                >
                  {btn?.label}
                </button>
              ))}
              <div className="kp-buttons d-flex a-center">
                <button className="kb_button d-flex a-center" id="form_kp">
                  <img src={KpIcon} alt="" /> <p></p>
                </button>
                <button className="kb_button d-flex a-center" id="add_kp">
                  <img src={KpIcon} alt="" /> <p> КП</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="element-body">
        <div
          className="element-status_line"
          style={{ background: `${data?.object?.bar_color}` }}
        ></div>
        <div className="element-tabs_settings d-flex a-center j-between">
          <div className="element-tabs d-flex a-center">
            {tabs?.map((tab) => (
              <button
                className={`${
                  data.isActive === tab.id
                    ? "element-tab active-tab"
                    : "element-tab"
                }`}
                id={tab.id}
                onClick={() => data.onClick(tab.id)}
              >
                {tab.title}
              </button>
            ))}
          </div>
          <button id="menu_icon" className="menu_icon">
            <img src={Menu} alt="" />
          </button>
        </div>
        {data.isActive === 0 ? (
          <div className="object_section">
            <div className="element-main_information">
              <div className="element-object_information">
                <div className="element-title__action d-flex a-center j-between">
                  <h6>Основная информация</h6>
                  <button className="copy">
                    <img src={Copy} alt="" />
                  </button>
                </div>
                <div className="element-object_details a-start">
                  <div className="element-object_detail d-flex a-center">
                    <p className="element-object_detail_title">Этаж:</p>
                    <h6 className="element-object_detail_info">
                      {data?.object?.floor}
                    </h6>
                  </div>
                  <div className="element-object_detail d-flex a-center">
                    <p className="element-object_detail_title">
                      Количество уровней:
                    </p>
                    <h6 className="element-object_detail_info">
                      {data?.object?.level}
                    </h6>
                  </div>
                  <div className="element-object_detail d-flex a-center">
                    <p className="element-object_detail_title">
                      Количество комнат:
                    </p>
                    <h6 className="element-object_detail_info">
                      {data?.object?.room_amount}
                    </h6>
                  </div>
                  <div className="element-object_detail d-flex column">
                    <p className="element-object_detail_title">Планировка:</p>
                    <h6
                      className="element-object_detail_info"
                      style={{ padding: 0, wordBreak: "break-all" }}
                    >
                      {data?.object?.layout}
                    </h6>
                  </div>
                  <div className="element-object_detail d-flex a-center">
                    <p className="element-object_detail_title">
                      Жилая площадь, м2:
                    </p>
                    <h6 className="element-object_detail_info">
                      {data?.object?.living_area}
                    </h6>
                  </div>
                  <div className="element-object_detail d-flex a-center">
                    <p className="element-object_detail_title">
                      Общая площадь, м2:
                    </p>
                    <h6 className="element-object_detail_info">
                      {data?.object?.total_area}
                    </h6>
                  </div>
                  <div className="element-object_detail d-flex a-center">
                    <p className="element-object_detail_title">Отделка:</p>
                    <h6 className="element-object_detail_info">
                      {data?.object?.finishing}
                    </h6>
                  </div>
                  <div className="element-object_detail d-flex a-center">
                    <p className="element-object_detail_title">Санузел:</p>
                    <h6 className="element-object_detail_info">
                      {data?.object?.bathroom}
                    </h6>
                  </div>
                  <div className="element-object_detail d-flex a-center">
                    <p className="element-object_detail_title">Балконы, м2:</p>
                    <h6 className="element-object_detail_info">
                      {data?.object?.balcony}
                    </h6>
                  </div>
                  <div className="element-object_detail d-flex a-center">
                    <p className="element-object_detail_title">Лоджии, м2:</p>
                    <h6 className="element-object_detail_info">
                      {data?.object?.loggia}
                    </h6>
                  </div>
                  <div className="element-object_detail d-flex a-center">
                    <p className="element-object_detail_title">Террасы, м2:</p>
                    <h6 className="element-object_detail_info">
                      {data?.object?.terrace}
                    </h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="element-main_information">
              <div className="element-object_information">
                <div className="element-title__action d-flex a-center j-between">
                  <div className="flex a-center">
                    <h6>Описание</h6>
                    {editDesc && (
                      <button
                        className="template"
                        onClick={data?.object?.handleTemplate}
                      >
                        Заполнить по шаблону
                      </button>
                    )}
                  </div>
                  <div className="flex a-center">
                    {editDesc ? (
                      <button
                        className="edit"
                        onClick={() => {
                          data.postTemplate(data?.object?.description);
                          setEditDesc(!editDesc);
                        }}
                      >
                        <img src={Save} alt="" />
                      </button>
                    ) : (
                      <button
                        className="edit"
                        onClick={() => setEditDesc(!editDesc)}
                      >
                        <img src={Pen} alt="" />
                      </button>
                    )}
                    <button
                      className="hideButton"
                      onClick={() => setShowDesc(!showDesc)}
                    >
                      <img
                        src={Angle}
                        alt=""
                        style={
                          showDesc ? null : { transform: "rotate(180deg)" }
                        }
                      />
                    </button>
                  </div>
                </div>
                {showDesc && (
                  <div className="element_description a-start">
                    <textarea
                      rows={5}
                      readOnly={editDesc ? false : true}
                      style={
                        editDesc
                          ? {
                              background: "#F8F8F9",
                              outline: "none",
                              width: "100%",
                              border: "none",
                            }
                          : { width: "100%", outline: "none", border: "none" }
                      }
                      onChange={(e) => data.handleDescription(e.target.value)}
                      value={data?.object?.description}
                    />
                    <a
                      href={data?.object?.model_3d}
                      style={{ marginTop: 16, display: "inline-block" }}
                    >
                      3D-модель квартиры
                    </a>
                  </div>
                )}
              </div>
            </div>
            <div className="element-main_information">
              <div className="element-object_information">
                <div className="element-title__action d-flex a-center j-between">
                  <h6>Цены</h6>
                  {editPrice ? (
                    <button
                      className="edit"
                      onClick={() => {
                        setEditPrice(!editPrice);
                        data.postPrices(data.prices);
                        setType(false);
                      }}
                    >
                      <img src={Save} alt="" />
                    </button>
                  ) : (
                    <button
                      className="edit"
                      onClick={() => setEditPrice(!editPrice)}
                    >
                      <img src={Pen} alt="" />
                    </button>
                  )}
                </div>
                <div className="a-start">
                  {data?.object?.prices?.map((e, i) => (
                    <div
                      className=""
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fill, minmax(200px, 1fr))",
                        marginBottom: 16,
                      }}
                    >
                      <div className="element-object_detail d-flex column relative">
                        <p className="element-object_detail_title">Вид цены:</p>
                        <div className="flex a-center">
                          <input
                            readOnly={editPrice ? false : true}
                            style={
                              editPrice
                                ? {
                                    background: "#F8F8F9",
                                    outline: "none",
                                    border: "none",
                                  }
                                : {
                                    outline: "none",
                                    border: "none",
                                  }
                            }
                            className="element-object_detail_info"
                            id={e?.type_of_price}
                            value={e?.type_of_price_name}
                          />
                          <img
                            src={Angle}
                            alt=""
                            onClick={() => {
                              toggleTypes(i);
                            }}
                            style={
                              type && editPrice
                                ? {
                                    transform: "rotate(180deg)",
                                  }
                                : {}
                            }
                          />
                        </div>
                        {editPrice && e?.showType && (
                          <div
                            className="select_type"
                            style={{
                              zIndex: 2,
                              boxShadow: "1px 1px 30px 0px #1B272F0D",
                              fontSize: 14,
                              padding: "8px 0",
                              position: "absolute",
                              top: "100%",
                              background: "white",
                            }}
                          >
                            {data.typeValues?.map((type) => (
                              <div
                                id={type.value}
                                className="type"
                                style={{
                                  marginBottom: 8,
                                  padding: "0 8px",
                                  cursor: "pointer",
                                }}
                                onClick={(e) => {
                                  toggleTypes(i);
                                  data.handleTypeOfPrice(e, i);
                                  setType(false);
                                }}
                              >
                                {type.label}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="element-object_detail d-flex column">
                        <p className="element-object_detail_title">
                          Текущая цена, м2:
                        </p>
                        <input
                          readOnly={editPrice ? false : true}
                          style={
                            editPrice
                              ? {
                                  background: "#F8F8F9",
                                  outline: "none",
                                  border: "none",
                                }
                              : {
                                  outline: "none",
                                  border: "none",
                                }
                          }
                          className="element-object_detail_info"
                          value={e?.price}
                          onChange={(e) => data.handlePrice(e.target.value, i)}
                        />
                      </div>
                      <div className="element-object_detail d-flex column">
                        <p className="element-object_detail_title">
                          Текущая стоимость:
                        </p>
                        <input
                          readOnly={editPrice ? false : true}
                          style={
                            editPrice
                              ? {
                                  background: "#F8F8F9",
                                  outline: "none",
                                  border: "none",
                                }
                              : {
                                  outline: "none",
                                  border: "none",
                                }
                          }
                          className="element-object_detail_info"
                          value={e?.cost}
                          onChange={(e) => data.handleCost(e.target.value, i)}
                        />
                      </div>
                    </div>
                  ))}
                  <div
                    className="elememt-prices_sum"
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(200px, 1fr))",
                    }}
                  >
                    <div className="element-object_detail d-flex a-center">
                      <p className="element-object_detail_title">
                        Сумма продажи:
                      </p>
                      <h6 className="element-object_detail_info">
                        {data?.object?.sale_amount}
                      </h6>
                    </div>
                    <div className="element-object_detail d-flex a-center">
                      <p className="element-object_detail_title">Оплачено:</p>
                      <h6 className="element-object_detail_info">
                        {data?.object?.paid}
                      </h6>
                    </div>
                    <div className="element-object_detail d-flex a-center">
                      <p className="element-object_detail_title">Долг:</p>
                      <h6 className="element-object_detail_info">
                        {data?.object?.debt}
                      </h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="element-main_information">
              <div className="element-object_information">
                <div className="element-title__action d-flex a-center j-between">
                  <h6>Скидки</h6>
                </div>
                <div className="discount_table">
                  <div className="flex a-start">
                    <div className="discount discount_name">
                      Название скидки
                    </div>
                    <div className="discount discount_size">Размер скидки</div>
                  </div>
                  {data?.object?.discounts?.map((discount) => (
                    <div className="flex a-start">
                      <div className="discount discount_name">
                        {discount.name}
                      </div>
                      <div className="discount discount_size">
                        {discount.percent}% ({discount.amount})
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="element-main_information">
              <div className="element-object_information">
                <div className="element-title__action d-flex a-center j-between">
                  <h6>Сделка</h6>
                  <button className="copy">
                    <img src={Copy} alt="" />
                  </button>
                </div>
                <div className="a-start">
                  <div
                    className="element_deal-info"
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(300px, 1fr))",
                      marginBottom: 16,
                    }}
                  >
                    <div className="element-object_detail d-flex a-center">
                      <p className="element-object_detail_title">Клиент:</p>
                      <h6 className="element-object_detail_info">
                        {data?.object?.client}
                      </h6>
                    </div>
                    <div className="element-object_detail d-flex a-center">
                      <p className="element-object_detail_title">Телефон:</p>
                      <div className="flex a-center">
                        <h6 className="element-object_detail_info">
                          {data?.object?.phone}
                        </h6>
                        <div className="call_client" ref={divRef}>
                          <button
                            className="call"
                            id={`client_call_${data?.object?.phone}`}
                            onClick={() => {
                              setOpenAts(!openAts);
                            }}
                          >
                            <img src={Phone} alt="" />
                          </button>
                          {openAts && (
                            <div className="all_ats">
                              {atsNums?.map((ats) => (
                                <div
                                  className="ats"
                                  id={`ATS_call_${ats}_${data?.object?.number}`}
                                  onClick={() => setOpenAts(false)}
                                >
                                  {ats}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="element-object_detail d-flex a-center">
                      <p className="element-object_detail_title">
                        Бронирование:
                      </p>
                      {data?.object?.reservation?.label.trim() === "" ? null : (
                        <h6
                          className="element-object_detail_info"
                          id={data?.object?.reservation?.value}
                        >
                          {data?.object?.reservation?.label}
                        </h6>
                      )}
                      <button
                        className="copy"
                        id={`open_reserv_${data.id}`}
                        style={{
                          background: "transparent",
                          border: "none",
                          cursor: "pointer",
                        }}
                      >
                        <img src={Copy} alt="" />
                      </button>
                    </div>
                    <div className="element-object_detail d-flex a-center">
                      <p className="element-object_detail_title">
                        Дата оформления сделки:
                      </p>
                      <h6 className="element-object_detail_info">
                        {data?.object?.deal_date}
                      </h6>
                    </div>
                    <div className="element-object_detail d-flex a-center">
                      <p className="element-object_detail_title">
                        Автор сделки:
                      </p>
                      <h6 className="element-object_detail_info">
                        {data?.object?.autor}
                      </h6>
                    </div>
                    <div className="element-object_detail d-flex a-center">
                      <p className="element-object_detail_title">
                        Ответственный:
                      </p>
                      <h6 className="element-object_detail_info">
                        {data?.object?.responsible}
                      </h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : data.isActive === 1 ? (
          <div className="ad_section">
            <div className="element-main_information">
              {data?.ad?.ads?.map((ad) => (
                <div className="element-object_information">
                  <div className="element-title__action d-flex a-center j-between">
                    <h6>{ad.label}</h6>
                    <button className="copy">
                      <img src={Pen} alt="" />
                    </button>
                  </div>
                  <div
                    className="element-object_details a-start"
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(200px, 1fr))",
                    }}
                  >
                    {ad?.fields?.map((field) => (
                      <div className="element-object_detail d-flex a-center">
                        <p
                          className="element-object_detail_title"
                          id={field?.id}
                        >
                          {field?.label}
                        </p>
                        <h6
                          className="element-object_detail_info"
                          id={field?.value_name}
                        >
                          {field?.value ? `: ${field?.value}` : ""}
                        </h6>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  ) : null;
};

export default BoardElement;
