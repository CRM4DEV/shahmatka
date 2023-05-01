import axios from "axios";
import React, { useState, useEffect } from "react";
import "./App.css";
import Board from "./board/Board";
import Settings from "./settings/Settings";

function App() {
  const [cards, setCards] = useState([]);
  const token = "a69fc66c-05fe-4161-80fa-278c400f3160";

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const api = `https://prog1.4dev.app/api/hs/restapi_v1/chess/cards`;
  //       const response = await axios.(api, { headers: { "Authorization": `Bearer ${token}` } });
  //       setCards(response.data);
  //       console.log(response.data);  
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   };

  //   fetchData();
  // }, [token]);

  useEffect(() => {
    const postData = {
      type: 'Шахматка',
      show_total: true,
      show_archived: true,
      district: '',
      object: '',
      section: '',
      without_secondary: true,
      only_primary_without_secondary: true
    };

    const headers = {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };

    axios.post('https://prog1.4dev.app/api/hs/restapi_v1/chess/cards', postData, { headers })
      .then(response => {
        console.log(response.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, []);

  const handleSubmit = async (event) => {
    try {
      const headers = {
        Authorization: `Bearer ${token}`
      };
      const response = await axios.post('https://prog1.4dev.app/api/hs/restapi_v1/chess/cards', cards, { headers });
      console.log(response.data); // handle successful response
    } catch (error) {
      console.error(error); // handle error response
    }
  };

  handleSubmit()

  return (
    <div className="App">
      <Settings />
      <Board />
    </div>
  );
}

export default App;
