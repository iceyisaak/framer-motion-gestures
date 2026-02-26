import SwipeableCard from "./components/SwipeableCard";
import DraggableBox from "./components/DraggableBox";
import RotateOnDrag from "./components/RotateOnDrag";
import TapToChangeColor from "./components/TapToChangeColor";
import LongPressToChangeSize from "./components/LongPressToChangeSize";
import GestureBasedImageGallery from "./components/GestureBasedImageGallery";

const App = () => {
  return (
    <section
      className="h-screen flex justify-center
     items-center "
    >
      <SwipeableCard />
      <DraggableBox />
      <RotateOnDrag />
      <TapToChangeColor />
      <LongPressToChangeSize />
      <GestureBasedImageGallery />
    </section>
  );
};

export default App;
