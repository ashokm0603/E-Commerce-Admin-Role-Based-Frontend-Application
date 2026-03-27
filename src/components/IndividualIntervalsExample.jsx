import Carousel from "react-bootstrap/Carousel";
import ExampleCarouselImage from "./ExampleCarouselImage";

function IndividualIntervalsExample() {
  return (
    <Carousel>
      <Carousel.Item interval={1000}>
        <h1 id="admin-title">Welcome to Admin Home Page</h1>
        <ExampleCarouselImage text="https://tse1.mm.bing.net/th/id/OIP.YLWJ3oDZXT53ZNPWsgC4FwHaDt?rs=1&pid=ImgDetMain&o=7&rm=3" />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item interval={500}>
        <h1 id="admin-title">Welcome to Admin Home Page</h1>
        <ExampleCarouselImage text="https://png.pngtree.com/thumb_back/fh260/background/20230716/pngtree-3d-rendering-of-mobile-e-commerce-shopping-image_3879119.jpg" />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <h1 id="admin-title">Welcome to Admin Home Page</h1>
        <ExampleCarouselImage text="https://png.pngtree.com/background/20230621/original/pngtree-illustrated-3d-concepts-of-online-shopping-discount-promotions-and-mega-sales-picture-image_3913132.jpg" />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default IndividualIntervalsExample;
