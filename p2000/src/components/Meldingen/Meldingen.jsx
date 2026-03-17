import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import RegionSelector from "../utils/RegionSelector";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRefresh } from "@fortawesome/free-solid-svg-icons";
import { useFetchData } from "../hooks/useFetchData";
import MeldingenItem from "./MeldingenItem";
import MeldingenModal from "./MeldingenModal";
import { regions, regionDetails } from "../../constants/regions";

const DEFAULT_REGION = "twente";
const REFRESH_COOLDOWN = 5;

const Meldingen = () => {
  const [data, setData] = useState([]);
  const [show, setShow] = useState(false);
  const [currentItem, setCurrentItem] = useState(null);
  const [regionKey, setRegionKey] = useState(DEFAULT_REGION);
  const [disabled, setDisabled] = useState(false);
  const [countdown, setCountdown] = useState(REFRESH_COOLDOWN);
  const { region } = useParams();

  useEffect(() => {
    if (regions[region]) {
      setRegionKey(region);
    }
  }, [region]);

  const fetchData = useFetchData(regionKey, setData);

  useEffect(() => {
    setData([]);
    fetchData();
    const intervalId = setInterval(fetchData, 30000);
    return () => clearInterval(intervalId);
  }, [regionKey, fetchData]);

  useEffect(() => {
    const details = regionDetails[regionKey];
    document.title = `${details?.name ?? "Meldingen"} - P2000.me`;

    const metaDescription = document.querySelector('meta[name="description"]');
    const description = details?.description ?? regionDetails["all_regions"].description;

    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    } else {
      const meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      meta.content = description;
      document.head.appendChild(meta);
    }
  }, [regionKey]);

  useEffect(() => {
    if (!disabled) return;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setDisabled(false);
          return REFRESH_COOLDOWN;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [disabled]);

  const handleClose = () => setShow(false);
  const handleShow = (item) => {
    setCurrentItem(item);
    setShow(true);
  };
  const handleRegionChange = (key) => setRegionKey(key);
  const handleRefresh = () => {
    if (disabled) return;
    setData([]);
    fetchData();
    setDisabled(true);
  };

  return (
    <div className="container">
      <div className="header-container">
        <h1 className="bold">P2000 Meldingen</h1>
        <div className="subheader-container">
          <RegionSelector
            currentRegion={regions[regionKey]}
            onRegionChange={handleRegionChange}
          />
          <Button
            onClick={handleRefresh}
            variant="primary"
            className="refresh-button"
            disabled={disabled}
          >
            {disabled ? <span>{countdown}</span> : <FontAwesomeIcon icon={faRefresh} />}
          </Button>
        </div>
      </div>
      <Row>
        <ul className="timeline">
          {data.map((item) => (
            <MeldingenItem key={item.id} item={item} handleShow={handleShow} />
          ))}
        </ul>
      </Row>
      {currentItem && (
        <MeldingenModal show={show} handleClose={handleClose} item={currentItem} />
      )}
    </div>
  );
};

export default Meldingen;
