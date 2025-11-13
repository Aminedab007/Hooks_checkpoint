import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

export default function MovieCard({ movie }) {
  return (
    <Card className="movie-card shadow-sm h-100">
      <div className="movie-img-container">
        <Card.Img
          variant="top"
          src={movie.poster}
          className="movie-img"
        />
      </div>

      <Card.Body className="text-center">
        <Card.Title className="movie-title">{movie.title}</Card.Title>

        <span className="movie-rating">⭐ {movie.rating}</span>

        <Card.Text className="movie-description">
          {movie.description}
        </Card.Text>

        <Button variant="outline-primary" size="sm">
          Voir plus
        </Button>
      </Card.Body>
    </Card>
  );
}
