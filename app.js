const parent = React.createElement("div", { id: "parent" }, React.createElement("div", { id: "child" }, [React.createElement("h1", {}, "I am heading"),
  React.createElement("h2", {}, "I am heading 2")
]));

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

console.log(parent);


/*
 <div id="parent">
    <div id="child">
      <h1>I am headline</h1>
    </div>
  </div>

  */