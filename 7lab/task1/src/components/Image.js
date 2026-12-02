import { useState } from "react";

function Image() {
  const [visible, setVisible] = useState(true);
  const [width, setWidth] = useState(600);

  const add = () => {
    if (!visible) {
      setVisible(true);
      setWidth(600);
    }
  };

  const remove = () => setVisible(false);
  const increase = () => visible && setWidth((w) => w + 50);
  const decrease = () => visible && setWidth((w) => Math.max(50, w - 50));

  return (
    <>
      <div id="image-container">
        {visible && (
          <a href="https://www.turismoroma.it/">
            <img
              id="image"
              src={process.env.PUBLIC_URL + "/rome.jpg"}
              alt="Рим"
              width={width}
            />
          </a>
        )}
      </div>

      <div className="buttons">
        <button onClick={add}>Додати</button>
        <button onClick={remove}>Видалити</button>
        <button onClick={increase}>Збільшити</button>
        <button onClick={decrease}>Зменшити</button>
      </div>
    </>
  );
}

export default Image;