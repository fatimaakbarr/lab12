import { useState } from 'react';
import Button from './ui/Button';
import ButtonGroup from './ui/ButtonGroup';
import Card from './ui/Card';
import ErrorMessage from './ui/ErrorMessage';
import SearchInput from './ui/SearchInput';
import Spinner from './ui/Spinner';
import styles from './ComponentsDemo.module.css';

const VARIANTS = ['primary', 'secondary', 'danger'];
const SIZES = ['sm', 'md'];

/** A small gallery of the reusable components (used for the Task 2 screenshots). */
function ComponentsDemo() {
  const [clicks, setClicks] = useState(0);
  const [demoText, setDemoText] = useState('');

  return (
    <>
      <Card title="Button: variants and sizes">
        <div className={styles.matrix}>
          {SIZES.map((size) => (
            <div key={size} className={styles.row}>
              <code className={styles.tag}>size=&quot;{size}&quot;</code>
              {VARIANTS.map((variant) => (
                <Button
                  key={variant}
                  variant={variant}
                  size={size}
                  onClick={() => setClicks((count) => count + 1)}
                >
                  {variant}
                </Button>
              ))}
              <Button size={size} disabled>
                disabled
              </Button>
            </div>
          ))}
        </div>
        <p className={styles.note}>Buttons clicked {clicks} times.</p>
      </Card>

      <Card
        title="Card with a footer slot"
        footer={
          <>
            <span>This footer is JSX passed through the footer prop.</span>
            <ButtonGroup size="sm">
              <Button variant="secondary">Cancel</Button>
              <Button>Save</Button>
            </ButtonGroup>
          </>
        }
      >
        <p className={styles.text}>
          The body comes from <code>children</code>. The footer is shown only when the{' '}
          <code>footer</code> prop is given.
        </p>
      </Card>

      <div className={styles.grid}>
        <Card title="Spinner">
          <Spinner />
        </Card>
        <Card title="ErrorMessage">
          <ErrorMessage message="Could not load data." onRetry={() => setClicks(0)} />
        </Card>
        <Card title="SearchInput">
          <SearchInput
            label="Controlled input"
            placeholder="Type here..."
            value={demoText}
            onChange={setDemoText}
          />
          <p className={styles.note}>Parent state: “{demoText}”</p>
        </Card>
      </div>
    </>
  );
}

export default ComponentsDemo;
