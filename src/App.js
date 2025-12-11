import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { ToustProvider } from "./context/toasContext";
import BTNGroupProvider from "./context/btnGroupContext";
import TodosList from "./componet/todosList";
import ToDosProvider from "./context/contextAllToDo";

function App() {
  // them
  let theme = createTheme({
    palette: {
      primary: {
        main: "#004d40",
      },
    },
  });
  // them
  return (
    // theme to colors and fonts (metril UI)
    <ThemeProvider theme={theme}>
      {/* reducer to add or del or upd or .... */}
      <ToDosProvider>
        {/* btn group state*/}
        <BTNGroupProvider>
          {/* touste provider */}
          <ToustProvider>
            <div className="App">
              <TodosList />
            </div>
          </ToustProvider>
        </BTNGroupProvider>
      </ToDosProvider>
    </ThemeProvider>
  );
}

export default App;
