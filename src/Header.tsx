type Props = {
  title?: string;
};

const Header = ({ title }: Props) => {
  return <div>Welcome to {title || "Header"}</div>;
};

export default Header;
