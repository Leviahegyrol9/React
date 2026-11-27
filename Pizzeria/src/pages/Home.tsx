import { useEffect, useState } from "react";
import type { Pizza } from "../type/Pizza";
import { Button, Card, Row } from "react-bootstrap";
import apiClient from "../api/apiClient";

const Home = () => {
  const [pizzak, setPizzak] = useState<Pizza[]>([]);

  useEffect(() => {
    apiClient
      .get("/pizzak")
      .then((res) => setPizzak(res.data))
      .catch((e) => console.error(e));
  });

  const deleteBtn = (id: number) => {
    apiClient
      .delete(`/pizzak/${id}`)
      .then(() => setPizzak(pizzak.filter((p) => p.id != id)))
      .catch((e) => console.error(e));
  };

  const generateCard = (p: Pizza) => {
    return (
      <Card style={{ width: "18rem" }}>
        <Card.Img variant="top" src={p.imageUrl} />
        <Card.Body>
          <Card.Title>{p.nev}</Card.Title>
          <Card.Text>{p.leiras}</Card.Text>
          <Card.Text>{p.ar}</Card.Text>
        </Card.Body>
        <Card.Footer>
          <Button variant="primary">Megtekintés</Button>
          <Button variant="danger" onClick={() => deleteBtn(p.id)}>
            Törlés
          </Button>
          <Button variant="info">Módosítás</Button>
        </Card.Footer>
      </Card>
    );
  };

  return (
    <>
      <Row>{pizzak.map(generateCard)}</Row>
    </>
  );
};

export default Home;
