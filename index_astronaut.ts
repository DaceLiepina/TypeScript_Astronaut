// Создайте тип Astronaut (Космонавт), у которого есть следующие поля: isInSpace — булево значение (находится ли в космосе) experienceYears — число (сколько лет опыта) assistantRobot — объект типа Robot missions — массив строк, например: ["Moon Landing", "ISS Maintenance"] Тип Robot должен быть объектом с ключом model (например, { model: "XR-12" }). Затем создайте типизированные переменные, используя эти типы.

type Robot = {
  model: string;
};

type Astronaut = {
  isInSpace: boolean;
  experienceYears: number;
  assistantRobot: Robot;
  missions: string[];
};


const robot1: Robot = {
  model: "XR-12"
};

const robot2: Robot = {
  model: "KK-55"
};


const astronaut1: Astronaut = {
  isInSpace: true,
  experienceYears: 7,
  assistantRobot: robot1,
  missions: ["Moon Landing", "ISS Maintenance"]
};


const astronaut2: Astronaut = {
  isInSpace: true,
  experienceYears: 14,
  assistantRobot: robot2,
  missions: ["Shuttle-Mir program", "Gemini program"]
};


const astronaut3: Astronaut = {
  isInSpace: true,
  experienceYears: 21,
  assistantRobot: robot1,
  missions: ["ISS Maintenance", "Gemini program", "International Space Station"	]

}

type SpaceUnit = Astronaut | Robot;

let unit: SpaceUnit;

unit = robot2;
console.log("Unit as a Robot", unit.model);

unit = astronaut2;
console.log("Unit as an Astronaut", unit.missions);
