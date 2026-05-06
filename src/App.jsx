import './app.css';

function App() {
  return (
    <div className="app">
      <Header />
    </div>
  );
}
export default App;

function Header() {
  return (
    <div className="header">
      <div>
        <h2>Smart task tracker</h2>
        <p className="header-title">organiuze your task stay productive</p>
      </div>
      <HeaderControls />
    </div>
  );
}

function HeaderControls() {
  return (
    <div>
      {/* <button>undo</button>
      <button>redo</button>
      <button>🌙</button> */}
      <Button>UNDO </Button>
      <Button>REDU </Button>
      <Button>CHANGE MODE </Button>
    </div>
  );
}

function Filters() {
  return <div>filters</div>;
}
function TaskForm() {}
function TaskList() {}
function Task() {}
function LoaderErrorBanner() {}

function Button({ children }) {
  return <button>{children}</button>;
}
