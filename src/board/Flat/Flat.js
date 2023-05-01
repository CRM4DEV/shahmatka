import React from "react";
import { AreaIcon, BalconyIcon } from "../../icons";

const Flat = (props) => {
  return (
    <div className="flat" style={{ background: `${props.statusColor}`}} id={props.id}>
      <div className="flat-top d-flex a-center j-center">
        <div className="flat-sale flat-top_detail">
          <p>{props.sale}%</p>
        </div>
        <div className="flat-elem flat-top_detail">
          <p>{props.elem}</p>
        </div>
        <div className="flat-rooms flat-top_detail">
          <p>{props.rooms}</p>
        </div>
        <div className="flat-number flat-top_detail">
          <p>{props.number}</p>
        </div>
      </div>
      <div className="flat-client">
        <p>{props.client}</p>
      </div>
      <div className="flat-status"></div>
      <div className="flat-details">
        <div className="flat-area flat-detail d-flex a-center">
          <img src={AreaIcon} alt="" />
          <p>{props.area}</p>
          <span>
            м<sup>2</sup>
          </span>
        </div>
        <div className="flat-balcony flat-detail d-flex a-center">
          <img src={BalconyIcon} alt="" />
          <p>{props.balconyArea}</p>
          <span>
            м<sup>2</sup>
          </span>
        </div>
        <div className="flat-cost_perMeter flat-detail d-flex a-center">
          <p className="flat-detail_title">За м2:</p>
          <p>{props.costPerMeter}</p>
          <span>₽</span>
        </div>
        <div className="flat-cost flat-detail d-flex a-center">
          <p className="flat-detail_title">Всего:</p>
          <p>{props.cost}</p>
          <span>₽</span>
        </div>
        <div className="flat-saleSum flat-detail d-flex a-center">
          <p className="flat-detail_title">Продано:</p>
          <p>{props.saleSum}</p>
          <span>₽</span>
        </div>
      </div>
    </div>
  );
};

export default Flat;
