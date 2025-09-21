import React from "react";
import Choices from "./Choices/Choices";
import Filters from "./Filters/Filters";
import Legend from "./Legend/Legend";
import Others from "./Others/Others";

const Settings = (props) => {
  // useEffect(() => {
  //   const fetchData = async () => {
  //     // Setting url's in getApiUrls variable
  //     const getApiUrls = [
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/settings",
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/filters",
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/objects",
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/legend",
  //     ];

  //     // GET request for all url's in getApiUrls
  //     const getRequests = getApiUrls.map((url) =>
  //       axios.get(url, {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //           "Content-Type": "application/json",
  //         },
  //       }),
  //     );

  //     // All the API requests are sent concurrently using Promise.all.
  //     // Once all the requests are resolved, the corresponding data is set using the response data from each request.
  //     // This approach will reduce the overall loading time by fetching data in parallel.
  //     try {
  //       const getResponses = await Promise.all(getRequests);
  //       const [settingsRes, filtersRes, objectsRes, legendRes] = getResponses;
  //       setSettingsData(settingsRes.data);
  //       setFiltersData(filtersRes.data);
  //       setObjectsData(objectsRes.data);
  //       setLegendData(legendRes.data);
  //       props.setShowTotal(settingsRes.data.show_total);
  //       props.setColoredBg(settingsRes.data.colored_background);
  //       props.setShowNames(settingsRes.data.setShowNames);
  //       props.hidePanel(settingsRes.data.show_card_names);
  //       props.setLegend(legendRes.data);
  //     } catch (error) {
  //       console.error(error);
  //     }

  //     // Post request for Actions(Действия)
  //     const postBody = {
  //       district: "a8e3c2c7-4917-11e8-8321-00155d000276",
  //       object: "c0306829-4919-11e8-8321-00155d000276",
  //       section: "c528c3c7-491b-11e8-8321-00155d000276",
  //     };

  //     const postApiUrl =
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/actions";

  //     try {
  //       const postResponse = await axios.post(postApiUrl, postBody, {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //           "Content-Type": "application/json",
  //         },
  //       });
  //       setActionsData(postResponse.data);
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   };

  //   fetchData();
  // }, []);

  // Post request for type changing
  // const handleType = async (e) => {
  //   try {
  //     await axios.post(
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/settings",
  //       {
  //         type: e,
  //       },
  //       {
  //         headers: {
  //           Authorization: `${token}`,
  //         },
  //       },
  //     );
  //     setSettingsData({ ...settingsData, type: e });
  //     props.setSelectedId(e);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  // Post request for handling legend
  // const handleLegend = async () => {
  //   try {
  //     await axios.post(
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/settings",
  //       {
  //         legend: !settingsData.legend,
  //       },
  //       {
  //         headers: {
  //           Authorization: `${token}`,
  //         },
  //       },
  //     );
  //     setSettingsData({ ...settingsData, legend: !settingsData.legend });
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  // const handleJK = async (e) => {
  //   try {
  //     await axios
  //       .get(
  //         `https://prog1.4dev.app/api/hs/restapi_v1/chess/objects?type=district&id=${e}`,
  //         {
  //           headers: {
  //             Authorization: `${token}`,
  //           },
  //         },
  //       )
  //       .then((res) => {
  //         setObjectsData({
  //           ...objectsData,
  //           districts: res.data.districts,
  //           objects: res.data.objects,
  //           sections: res.data.sections,
  //         });
  //         props.setPostData({
  //           ...props.postData,
  //           district: e,
  //           object: res.data.objects[0].id,
  //           section: res.data.sections[0].id,
  //         });
  //       });
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  // const handleGP = async (e) => {
  //   try {
  //     await axios
  //       .get(
  //         `https://prog1.4dev.app/api/hs/restapi_v1/chess/objects?type=object&id=${e}`,
  //         {
  //           headers: {
  //             Authorization: `${token}`,
  //           },
  //         },
  //       )
  //       .then((res) => {
  //         setObjectsData({
  //           ...objectsData,
  //           districts: res.data.districts,
  //           objects: res.data.objects,
  //           sections: res.data.sections,
  //         });
  //         props.setPostData({
  //           ...props.postData,
  //           object: e,
  //           section: res.data.sections[0].id,
  //         });
  //       });
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  // const handleSection = async (e) => {
  //   try {
  //     await axios
  //       .get(
  //         `https://prog1.4dev.app/api/hs/restapi_v1/chess/objects?type=section&id=${e}`,
  //         {
  //           headers: {
  //             Authorization: `${token}`,
  //           },
  //         },
  //       )
  //       .then((res) => {
  //         setObjectsData({
  //           ...objectsData,
  //           districts: res.data.districts,
  //           objects: res.data.objects,
  //           sections: res.data.sections,
  //         });
  //         props.setPostData({
  //           ...props.postData,
  //           section: e,
  //         });
  //       });
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  // const handleStatus = async (e) => {
  //   try {
  //     await axios.post(
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/settings",
  //       {
  //         status: e.value,
  //         status_name: e.label,
  //       },
  //       {
  //         headers: {
  //           Authorization: `${token}`,
  //         },
  //       },
  //     );
  //     setFiltersData({ ...filtersData, status: e.value, status_name: e.label });
  //     props.setStatus(e.value);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  // const handleRooms = async (e) => {
  //   try {
  //     await axios.post(
  //       "https://prog1.4dev.app/api/hs/restapi_v1/chess/settings",
  //       {
  //         room_amount_choosed: e,
  //       },
  //       {
  //         headers: {
  //           Authorization: `${token}`,
  //         },
  //       },
  //     );
  //     setFiltersData({ ...filtersData, room_amount_choosed: e });
  //     props.setRooms(e);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  return (
    <div className="settings">
      <Filters
        actions={props?.actions}
        settings={props?.settings}
        handleType={props?.handleType}
        handleLegend={props?.handleLegend}
        onClikcOpen={() => props.setOpenChoice(!props.openChoice)}
      />
      <div className={props.openChoice ? "showFilters" : "hideFilters"}>
        <Choices
          objects={props?.objects}
          open={props.openChoice}
          handleDistrict={props.handleDistrict}
          handleBuilding={props.handleBuilding}
          handleSection={props.handleSection}
        />
        <Others
          open={props.openChoice}
          filters={props?.filters}
          handleStatus={props?.handleStatus}
          handleRooms={props?.handleRooms}
          handlePlan={props?.handlePlan}
          setMinArea={props?.setMinArea}
          setMaxArea={props?.setMaxArea}
          setMinCost={props?.setMinCost}
          setMaxCost={props?.setMaxCost}
        />
      </div>
        <div className={props?.settings?.legend ? "showFilters" : "hideFilters"}>
          <Legend legend={props?.legend} />
        </div>
    </div>
  );
};

export default Settings;
