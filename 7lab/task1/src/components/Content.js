import React from "react";

const CHANGED_STYLE = {
  backgroundColor: "#c37272",
  color: "#16025e",
};

class Content extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      firstChanged: false,
      secondChanged: false,
    };
  }

  toggleFirst = () => {
    this.setState((prev) => ({ firstChanged: !prev.firstChanged }));
  };

  toggleSecond = () => {
    this.setState((prev) => ({ secondChanged: !prev.secondChanged }));
  };

  render() {
    const { firstChanged, secondChanged } = this.state;

    return (
      <main>
        <p>Хоббі</p>
        <ul>
          <li>Читання книг</li>
          <li>Тенніс</li>
          <li>Перегляд фільмів</li>
          <li
            id="firstElement"
            className="clickable"
            style={firstChanged ? CHANGED_STYLE : {}}
            onClick={this.toggleFirst}
          >
            Вивчення іноземних мов
          </li>
        </ul>

        <p
          className="secondElement"
          style={secondChanged ? CHANGED_STYLE : {}}
          onClick={this.toggleSecond}
        >
          Улюбленні фільми
        </p>
        <ol>
          <li>"Апокаліпсис наших днів", 1979</li>
          <li>"Індіана Джонс: У пошуках втраченого ковчега", 1981</li>
          <li>"Техаська різанина бензопилою", 1974</li>
          <li>"Superbad", 2007</li>
        </ol>

        <p>
          Рим - це столиця Італії, розташована в центральній частині країни на
          річці Тибр. Місто було засноване, за традиційною версією, у 753 році
          до н. е. і протягом століть відігравало важливу роль в історії Європи.
          <br />
          У давнину Рим був центром Римської республіки та Римської імперії.
          Сьогодні місто є одним із головних культурних, історичних і
          туристичних центрів Італії.
          <br />
          У Римі розташована велика кількість пам'яток античної, середньовічної
          та сучасної архітектури. Найвідомішими є Колізей, Римський форум,
          Пантеон, фонтан Треві та площа Навона.
          <br />
          На території міста також знаходиться Ватикан - центр Католицької
          церкви. Рим відомий своїми музеями, археологічними пам'ятками та
          історичними районами.
        </p>
      </main>
    );
  }
}

export default Content;