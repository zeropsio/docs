import React from 'react';
import Layout from '@theme/Layout';
import NotFoundContent from '@theme/NotFound/Content';
import DocsProviders from '../../providers/DocsProviders';

export default function Index(): JSX.Element {
  return (
    <DocsProviders>
      <Layout>
        <NotFoundContent />
      </Layout>
    </DocsProviders>
  );
}
