import { useNavigate } from "react-router-dom";
import { Card as BootstrapCard, Button } from "react-bootstrap";

interface CardProps {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
  box_count: number;
}

const MemeCard = ({ id, name, url, width, height, box_count }: CardProps) => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(
      `/edit?id=${id}&url=${encodeURIComponent(url)}&width=${width}&height=${height}&box_count=${box_count}`,
    );
  };

  return (
    <BootstrapCard style={{ width: "18rem", margin: "10px" }}>
      <BootstrapCard.Img variant="top" src={url} />
      <BootstrapCard.Body>
        <BootstrapCard.Title>{name}</BootstrapCard.Title>
        <Button variant="primary" onClick={handleClick}>
          Посмотреть мем
        </Button>
      </BootstrapCard.Body>
    </BootstrapCard>
  );
};

export default MemeCard;
