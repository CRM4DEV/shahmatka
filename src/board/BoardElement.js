import React from "react";
import { KpIcon } from "../icons";
import { Menu } from "../icons";
import { Copy } from "../icons";

const BoardElement = () => {
  return (
    <div className="element">
      <div className="element-overview_info d-flex">
        <div className="element-images">
          <div className="element-img">
            <img
              src="https://psgroup.in/blog/wp-content/uploads/2020/12/photo-1560185127-6ed189bf02f4.jpeg"
              alt=""
            />
          </div>
        </div>
        <div className="element-details">
          <h6 className="element-name">
            ЖК "Знаменский", ГП1, Подъезд 3, квартира №17
          </h6>
          <div className="element-status d-flex a-center">
            <h6>Статус:</h6>
            <p>Забронировано</p>
          </div>
          <div className="element-actions d-flex a-center">
            <button className="element-action" id="rent">
              Бронь
            </button>
            <button className="element-action" id="mortgage">
              Ипотека
            </button>
            <button className="element-action" id="deal">
              Договор
            </button>
            <div className="kp-buttons d-flex a-center">
              <button className="kb_button d-flex a-center" id="form_kp">
                <img src={KpIcon} alt="" /> <p> КП</p>
              </button>
              <button className="kb_button d-flex a-center" id="add_kp">
                <img src={KpIcon} alt="" /> <p> КП</p>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="element-body">
        <div className="element-status_line"></div>
        <div className="element-tabs_settings d-flex a-center j-between">
          <div className="element-tabs d-flex a-center">
            <button className="element-tab">Объект</button>
            <button className="element-tab">Реклама</button>
            <button className="element-tab">Статистика</button>
          </div>
          <button id="menu_icon" className="menu_icon">
            <img src={Menu} alt="" />
          </button>
        </div>
        <div className="element-main_information">
          <div className="element-object_information">
            <div className="element-title__action d-flex a-center j-between">
              <h6>Основная информация</h6>
              <button className="copy">
                <img src={Copy} alt="" />
              </button>
            </div>
            <div className="element-object_details">
              <div className="element-object_detail d-flex a-center">
                <p className="element-object_detail_title">Этаж:</p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
              <div className="element-object_detail d-flex a-center">
                <p className="element-object_detail_title">
                  Количество уровней:
                </p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
              <div className="element-object_detail d-flex a-centerl">
                <p className="element-object_detail_title">
                  Количество комнат:
                </p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
              <div className="element-object_detail d-flex a-center">
                <p className="element-object_detail_title">Планировка:</p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
              <div className="element-object_detail d-flex a-center">
                <p className="element-object_detail_title">
                  Жилая площадь, м2:
                </p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
              <div className="element-object_detail d-flex a-center">
                <p className="element-object_detail_title">
                  Общая площадь, м2:
                </p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
              <div className="element-object_detail d-flex a-center">
                <p className="element-object_detail_title">Отделка:</p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
              <div className="element-object_detail d-flex a-center">
                <p className="element-object_detail_title">Санузел:</p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
              <div className="element-object_detail d-flex a-center">
                <p className="element-object_detail_title">Балконы, м2:</p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
              <div className="element-object_detail d-flex a-center">
                <p className="element-object_detail_title">Лоджии, м2:</p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
              <div className="element-object_detail d-flex a-center">
                <p className="element-object_detail_title">Террасы, м2:</p>
                <h6 className="element-object_detail_info">2</h6>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardElement;
