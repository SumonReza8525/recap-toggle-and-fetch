import React, { Suspense } from "react";
import Users from "./Users";
import Toggle from "./Toggle";
const loadData = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();
  return data;
};

const App = () => {
  const dataPromise = loadData();

  return (
    <div>
      <Suspense fallback={<h1>Loading Data,,.</h1>}>
        <Users dataPromise={dataPromise}></Users>
      </Suspense>

      <Toggle></Toggle>
    </div>
  );
};

export default App;
