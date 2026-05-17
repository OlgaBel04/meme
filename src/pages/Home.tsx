import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Card from "../components/Card";
import { getAllMemes } from "../api/memes";

interface Meme {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
  box_count: number;
}

const Homepage = () => {
  const [data, setData] = useState<Meme[]>([]);
  useEffect(() => {
    const fetchMemes = async () => {
      const result = await getAllMemes();
      setData(result.data.memes);
    };
    fetchMemes();
  }, []);

  return (
    <Container>
      <Row>
        {data.map((meme) => (
          <Col key={meme.id} xs={12} sm={6} md={4} lg={3}>
            <Card {...meme} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Homepage;
