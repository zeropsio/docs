// The least and the most of each resource, where a page names no others. The table on the page and the Markdown of the
// page (plugins/markdown-source) both read them.
module.exports = {
  cpu: {
    name: 'CPU cores',
    min: '1',
    max: '8'
  },
  ram: {
    name: 'RAM',
    min: '0.125 GB',
    max: '48 GB'
  },
  disk: {
    name: 'Disk',
    min: '1 GB',
    max: '250 GB'
  }
};
