import { Button } from './Button';

export function HeaderControls({ toggleTheme, handleToggleRedo }) {
  return (
    <div>
      <Button handleClick={() => handleToggleRedo(false)}>UNDO </Button>
      <Button handleClick={() => handleToggleRedo(true)}>REDO </Button>
      <Button handleClick={() => toggleTheme()}>CHANGE MODE</Button>
    </div>
  );
}
