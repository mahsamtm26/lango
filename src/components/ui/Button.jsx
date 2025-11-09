const Button = ({ text, href = "#" }) => (
  <a href={href} className="btn">{text}</a>
);

export default Button;