import PropTypes from "prop-types";

const Form = ({ children, onSubmit, className = "" }) => {
  return (
    <form
      onSubmit={onSubmit}
      className={`space-y-4 ${className}`}
      autoComplete="off"
    >
      {children}
    </form>
  );
};

Form.propTypes = {
  children: PropTypes.node.isRequired,
  onSubmit: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default Form;
