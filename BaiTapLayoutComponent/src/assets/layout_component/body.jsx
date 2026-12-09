import Banner from "./banner";
import Item from "./item";

function Body() {
  return (
    <div className="container">
      <Banner />
      <div className="row text-center">
        <Item />
        <Item />
        <Item />
        <Item />
      </div>
    </div>
  );
}

export default Body;
