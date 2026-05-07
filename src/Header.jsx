import { HeaderControls } from './HeaderControls';

export function Header({ toggleTheme, handleToggleRedo }) {
  return (
    <div className="header">
      <div>
        <h2>Smart task tracker</h2>
        <p className="header-title">organiuze your task stay productive</p>
      </div>
      <HeaderControls
        handleToggleRedo={handleToggleRedo}
        toggleTheme={toggleTheme}
      />
    </div>
  );
}
