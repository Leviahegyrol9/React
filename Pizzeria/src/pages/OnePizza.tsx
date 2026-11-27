import { useEffect, useState } from "react";
import type { Pizza } from "../type/Pizza";
import { Button, Card, Row } from "react-bootstrap";
import apiClient from "../api/apiClient";
import { useNavigate, useParams } from "react-router-dom";

const OnePizza = () => {
  const [pizza, setPizza] = useState<Pizza[]>([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    apiClient
      .get(`/pizzak/${id}`)
      .then((res) => setPizza(res.data))
      .catch((e) => console.error(e));
  });

  const deleteBtn = () => {
    apiClient
      .delete(`/pizzak/${id}`)
      .then(() => navigate("/"))
      .catch((e) => console.error(e));
  };

  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={pizza?.imageUrl} />
      <Card.Body>
        <Card.Title>{pizza?.nev}</Card.Title>
        <Card.Text>{pizza?.leiras}</Card.Text>
        <Card.Text>{pizza?.ar}</Card.Text>
      </Card.Body>
      <Card.Footer>
        <Button variant="danger" onClick={deleteBtn}>
          Törlés
        </Button>
        <Button variant="info">Módosítás</Button>
      </Card.Footer>
    </Card>
  );
};

export default OnePizza;
