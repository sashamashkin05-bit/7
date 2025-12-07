import React from "react";
import UserCard from "./components/UserCard";
import "./App.css";

const App: React.FC = () => {
  return (
    <div className="appWrapper">
      <div className="contentCenter">
        <h1 className="pageTitle">Пример TypeScript типов в React</h1>
        <UserCard
          firstName="Александр"
          lastName="Машкин"
          age={20}
          isOnline={true}
          description={null}
          data={{ likes: 10 }}
          info="Данные подтверждены"
          tags={["JS", "TS", "React"]}
          position={[47, 28]}
          profile={{ id: 1, active: true }}
          status="active"
          direction="left"
        />
      </div>
    </div>
  );
};

export default App;
