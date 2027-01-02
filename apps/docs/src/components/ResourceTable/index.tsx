import React from 'react';

const DEFAULT_RESOURCES = require('./defaults.cjs');

type Resource = { name: string; min: string; max: string };
type Resources = Partial<Record<'cpu' | 'ram' | 'disk', Partial<Resource>>>;

/**
 * The least and the most of each resource a service can get. Drawn like every table of the text: the cells say
 * the name of their column and that their values are short, the way the build says it for a table of the page
 * (see plugins/rehype-wrap-tables).
 */
const ResourceTable = ({ resources = {} }: { resources?: Resources }) => {
  // Merge provided resources with defaults
  const finalResources = {
    cpu: { ...DEFAULT_RESOURCES.cpu, ...resources.cpu },
    ram: { ...DEFAULT_RESOURCES.ram, ...resources.ram },
    disk: { ...DEFAULT_RESOURCES.disk, ...resources.disk }
  };

  return (
    <div className="table-scroll-wrapper">
      <table data-cols="3" data-phone="table">
        <thead>
          <tr>
            <th><span className="sr-only">Resource</span></th>
            <th>Minimum</th>
            <th>Maximum</th>
          </tr>
        </thead>
        <tbody>
          {Object.values<Partial<Resource>>(finalResources).map((resource, index) => (
            <tr key={index}>
              <td data-label="Resource" data-short="">{resource.name}</td>
              <td data-label="Minimum" data-short="">{resource.min}</td>
              <td data-label="Maximum" data-short="">{resource.max}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResourceTable;
