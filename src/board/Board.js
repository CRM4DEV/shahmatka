import React, { useState } from "react";
import Flat from "./Flat/Flat";
import BoardElement from "./BoardElement";

const Board = () => {
  const [flats, setFlats] = useState([
    {
      id: 1,
      sale: "99",
      elem: "ВН",
      rooms: "2к",
      number: "№13",
      client: "Е.Н. Сумина",
      area: "38.76",
      balconyArea: "3.5",
      costPerMeter: "91500",
      cost: "3 546 540",
      saleSum: "3 546 540",
      status: "reserve",
      statusColor: "rgba(165, 28, 234, 0.3)",
    },
    {
      id: 2,
      sale: "99",
      elem: "ВН",
      rooms: "2к",
      number: "№13",
      client: "Е.Н. Суминка",
      area: "38.76",
      balconyArea: "3.5",
      costPerMeter: "91500",
      cost: "3 546 540",
      saleSum: "3 546 540",
      status: "free",
      status: "white",
    },
  ]);
  return (
    <div className="board">
      <div className="full-board d-flex">
        {/* <div className="board-details">
          {flats && flats?.map((flat) => <div className="board-detail">s</div>)}
        </div> */}
        <div className="board-elements">
          <div className="board-flats_num d-flex">
            {flats &&
              flats?.map((num, i) => (
                <div key={i} className="flat-num d-flex a-center j-center">
                  {i + 1}
                </div>
              ))}
          </div>
          <div className="board-flats d-flex">
            {flats && flats?.map((flat) => <Flat key={flat.id} {...flat} />)}
          </div>
        </div>
      </div>
      {/* <BoardElement /> */}
    </div>
  );
};

export default Board;
