import React from "react";
import PropTypes from "prop-types";

const Card = ({ children, className = "", title, icon: Icon }) => {
  return (
    <div className={`bg-white rounded-2xl p-6 shadow-md border border-gray-100 ${className}`}>
      {title && (
        <div className="flex items-center gap-2 mb-4">
          {Icon && <Icon className="w-5 h-5 text-blue-600" />}
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        </div>
      )}
      {children}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  title: PropTypes.string,
  icon: PropTypes.elementType,
};

export default Card;
