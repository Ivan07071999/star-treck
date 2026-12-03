import classes from './MyButton.module.css';

type MyButtonProps = {
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export const MyButton: React.FC<MyButtonProps> = ({ children, className, ...props }) => {
  const buttonClassName = [classes.myBtn, className].filter(Boolean).join(' ');

  return (
    <button {...props} className={buttonClassName}>
      {children}
    </button>
  );
};
