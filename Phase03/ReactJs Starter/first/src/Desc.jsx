const Desc = ({ onAction, children }) => {
  return (
    <>
      {children}
      <button type="button" onClick={onAction}>
        Click Me
      </button>
    </>
  );
};

export default Desc;
