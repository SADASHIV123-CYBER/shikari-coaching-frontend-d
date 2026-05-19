import React from 'react';
import { Link } from 'react-router-dom';

export function Button({ asChild = false, href, className = '', children, ...props }) {
  const classes = `btn ${className}`.trim();
  if (asChild && href) {
    return <Link to={href} className={classes} {...props}>{children}</Link>;
  }
  if (href) {
    return <a href={href} className={classes} {...props}>{children}</a>;
  }
  return <button className={classes} {...props}>{children}</button>;
}