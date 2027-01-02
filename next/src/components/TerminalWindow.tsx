import classes from './TerminalWindow.module.css';

type TerminalWindowProps = {
  title?: string;
  children: React.ReactNode;
  className?: string;
};

export function TerminalWindow({ title, children, className }: TerminalWindowProps) {
  return (
    <div className={classes.container}>
      <article className={[classes.window, className].filter(Boolean).join(' ')}>
        <div className={classes.header}>
          <div className={classes.buttons} aria-hidden="true">
            <span className={classes.close} />
            <span className={classes.minimize} />
            <span className={classes.maximize} />
          </div>
          {title ? <div className={classes.title}>{title}</div> : null}
        </div>
        <div className={classes.body}>{children}</div>
      </article>
    </div>
  );
}

export function PromptLine({ command }: { command: string }) {
  return (
    <div className={classes.promptLine}>
      <span className={classes.prompt} aria-hidden="true">
        $
      </span>
      <span className={classes.command}>{command}</span>
    </div>
  );
}

export function TerminalContent({ children }: { children: React.ReactNode }) {
  return <div className={classes.content}>{children}</div>;
}
