//import './index.css';
//import React from "react";
//import { render } from "react-dom";
//import { App } from "./App";
//render(<App />, document.getElementById("root"));


/* import './index.css';
import React from "react";
import ReactDom from "react-dom/client";
import { App } from "./App";

const root = ReactDom.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
); */

import { createRoot } from 'react-dom/client';
import React from 'react';
import { App } from './App';
import './index.css';
const container = document.getElementById('app');
const root = createRoot(container); // createRoot(container!) if you use TypeScript
root.render(<App tab="home" />);