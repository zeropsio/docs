import React from 'react';
import CodeBlock from '@theme/CodeBlock';
import { useLocation } from '@docusaurus/router';

// This module stays loaded across pages during client navigation and the build, so each page keeps its own values.
// Otherwise a component would show a value that an earlier page set and this page doesn't.
const pages = {};

const usePageVariables = () => {
  const { pathname } = useLocation();
  if (!pages[pathname]) {
    pages[pathname] = {};
  }
  return pages[pathname];
};

// Children let a page pass Markdown, such as a fenced code block, as the value.
export const SetVar = ({ name, value, children }) => {
  const variables = usePageVariables();
  variables[name] = value !== undefined ? value : children;
  return null;
};

export const Var = ({ name }) => {
  const variables = usePageVariables();
  return <>{variables[name] || ''}</>;
};

export const IfVar = ({ name, children }) => {
  const variables = usePageVariables();
  return variables[name] ? children : null;
};

export const VarLink = ({ name, path, children }) => {
  const variables = usePageVariables();
  const value = variables[name] || '';
  const href = path.replace('{{VAR}}', value);
  return <a href={href}>{children}</a>;
};

// A component can pass its template inline as `code` instead of naming a variable in `codeVar`.
export const VarCodeBlock = ({ codeVar, languageVar, code: inlineCode, language: inlineLanguage }) => {
  const variables = usePageVariables();
  const codeTemplate = inlineCode !== undefined ? inlineCode : variables[codeVar] || '';
  const language = inlineLanguage || variables[languageVar] || 'javascript';

  let code = codeTemplate;
  Object.keys(variables).forEach(key => {
    const placeholder = `{{${key}}}`;
    code = code.split(placeholder).join(variables[key]);
  });

  return <CodeBlock language={language}>{code}</CodeBlock>;
};

export const VarReasons = ({ name }) => {
  const variables = usePageVariables();
  const reasons = variables[name] || [];
  if (!Array.isArray(reasons) || reasons.length === 0) {
    return <p>If your application needs additional tools beyond the default environment, you'll need to build a custom runtime image.</p>;
  }

  return (
    <ul>
      {reasons.map((reason, index) => (
        <li key={index} dangerouslySetInnerHTML={{ __html: reason }} />
      ))}
    </ul>
  );
};

export default Var;