/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const orgAdapter = {
  getOrganizations: async () => {
    return [
      { id: '1', name: 'Adams Bridge', type: 'Enterprise' },
      { id: '2', name: 'Lifeview Health', type: 'Pro' }
    ];
  }
};

export const userAdapter = {
  getUsers: async () => {
    return [
      { id: '1', username: 'ashwadha', role: 'My Apps Admin', type: 'Adamsbridge' },
      { id: '2', username: 'roopesh_stage', role: 'Portal User', type: 'Customer' }
    ];
  }
};

export const knowledgeAdapter = {
  getArticles: async () => {
    return [
      { id: '1', title: 'User Registration Guide', category: 'Admin' },
      { id: '2', title: 'Billing Setup', category: 'Finance' }
    ];
  }
};
