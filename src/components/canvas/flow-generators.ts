import { Node, Edge } from '@xyflow/react';

// Helper to create EditorJS blocks
const createHeader = (text: string, level: number = 2) => ({
  type: 'header',
  data: { text, level }
});

const createParagraph = (text: string) => ({
  type: 'paragraph',
  data: { text }
});

const createList = (items: string[], style: 'ordered' | 'unordered' = 'unordered') => ({
  type: 'list',
  data: { style, items }
});

// Content Generators
export const getPRDContent = () => ({
  time: Date.now(),
  blocks: [
    createHeader('Smart Notifications PRD', 1),
    createParagraph('This document outlines the requirements for the new Smart Notifications feature.'),
    
    createHeader('1. Overview'),
    createParagraph('Smart Notifications aim to reduce alert fatigue by intelligently grouping and prioritizing notifications based on user behavior and urgency.'),
    
    createHeader('2. Problem Statement'),
    createParagraph('Users are currently overwhelmed by a high volume of low-priority alerts, causing them to miss critical information.'),
    
    createHeader('3. User Personas'),
    createList([
      '<b>DevOps Engineer:</b> Needs immediate alerts for critical system failures.',
      '<b>Product Manager:</b> Wants daily summaries of key metrics.',
      '<b>Team Lead:</b> Needs to track team activity without constant interruptions.'
    ]),
    
    createHeader('4. Requirements'),
    createHeader('4.1 Functional', 3),
    createList([
      'Auto-grouping of similar alerts within 5 minutes.',
      'Priority classification (Critical, Warning, Info).',
      'User-configurable mute schedules.',
      'Multi-channel delivery (Email, Slack, In-app).'
    ]),
    
    createHeader('5. KPIs'),
    createList([
      'Reduce daily notification volume by 40%.',
      'Increase click-through rate on critical alerts by 20%.',
      'Maintain < 100ms latency for alert processing.'
    ])
  ]
});

export const getEngineeringSpecContent = () => ({
  time: Date.now(),
  blocks: [
    createHeader('Engineering Specification: Smart Notifications', 1),
    
    createHeader('1. System Architecture'),
    createParagraph('The system will use an event-driven architecture with a dedicated Notification Service.'),
    
    createHeader('2. API Contract'),
    createParagraph('<b>POST /v1/notifications</b>'),
    createList([
      'userId: string',
      'type: string (alert | summary)',
      'priority: string (critical | high | medium | low)',
      'payload: object'
    ]),
    
    createHeader('3. Data Model'),
    createParagraph('<b>Notification Schema (MongoDB)</b>'),
    createList([
      '_id: ObjectId',
      'userId: ObjectId',
      'groupId: string (optional)',
      'status: string (unread | read | archived)',
      'createdAt: Date',
      'expiresAt: Date'
    ]),
    
    createHeader('4. Performance Constraints'),
    createList([
      'Throughput: 5000 events/sec',
      'Latency: < 200ms p99',
      'Storage: Retention policy of 30 days for logs'
    ])
  ]
});

export const getQATestPlanContent = () => ({
  time: Date.now(),
  blocks: [
    createHeader('QA Test Plan', 1),
    
    createHeader('1. Test Scenarios'),
    createHeader('1.1 Functional Tests', 3),
    createList([
      'Verify grouping logic for 10+ simultaneous alerts.',
      'Test priority overrides for "Critical" alerts.',
      'Validate mute schedule enforcement.'
    ]),
    
    createHeader('1.2 Negative Tests', 3),
    createList([
      'Send malformed payloads.',
      'Simulate network timeouts during delivery.',
      'Test with invalid user IDs.'
    ]),
    
    createHeader('2. Load Testing'),
    createParagraph('Simulate 10k concurrent users sending alerts. Monitor latency and error rates.'),
    
    createHeader('3. Acceptance Criteria'),
    createList([
      'All critical alerts delivered within 5s.',
      'Grouping logic works correctly for 99% of cases.',
      'No data loss during service restart.'
    ])
  ]
});

export const generateSmartNotificationsFlow = () => {
  const nodes: Node[] = [
    // 1. Input Node -> Problem Definition
    {
      id: '1',
      type: 'input',
      position: { x: 100, y: 300 },
      data: { label: 'Smart notifications should help users see only important alerts. Build this feature end-to-end.' },
    },
    
    // 2. Text Generator Node -> PRD Skeleton
    {
      id: '2',
      type: 'text-gen',
      position: { x: 500, y: 300 },
      data: { 
        blueprint: '# PRD Skeleton\n\n1. Overview\n2. Problem\n3. User Personas\n4. Requirements\n5. Flows\n6. KPIs' 
      },
    },
    
    // 3. Document Node -> Full PRD
    {
      id: '3',
      type: 'document',
      position: { x: 900, y: 300 },
      data: { 
        label: 'Product Requirements Doc', 
        status: 'complete',
        content: getPRDContent()
      },
    },
    
    // 4. Input Node -> UI/UX References
    {
      id: '4',
      type: 'input',
      position: { x: 900, y: 600 },
      data: { label: 'Use mobile-first design. Follow our existing alerts sidebar. Dark mode required.' },
    },
    
    // 5. Image Generator Node -> UI Mockups
    {
      id: '5',
      type: 'image-gen',
      position: { x: 1300, y: 450 },
      data: { label: 'UI Mockups' },
    },
    
    // 6. Sheet Node -> Requirements Table
    {
      id: '6',
      type: 'sheet',
      position: { x: 1300, y: 150 },
      data: { label: 'Sprint Plan' },
    },
    
    // 7. Text Generator Node -> Engineering Breakdown
    {
      id: '7',
      type: 'text-gen',
      position: { x: 1700, y: 300 },
      data: { 
        blueprint: '# Engineering Breakdown\n\n1. API Design\n2. Database Schema\n3. Service Architecture\n4. Caching Strategy' 
      },
    },
    
    // 8. Document Node -> Engineering Spec
    {
      id: '8',
      type: 'document',
      position: { x: 2100, y: 300 },
      data: { 
        label: 'Engineering Spec', 
        status: 'pending',
        content: getEngineeringSpecContent()
      },
    },
    
    // 9. Input Node -> QA Constraints
    {
      id: '9',
      type: 'input',
      position: { x: 2100, y: 600 },
      data: { label: 'Test for high-frequency alert streams. Add boundary tests for mute/unmute states.' },
    },
    
    // 10. Document Node -> QA Test Plan
    {
      id: '10',
      type: 'document',
      position: { x: 2500, y: 450 },
      data: { 
        label: 'QA Test Plan', 
        status: 'pending',
        content: getQATestPlanContent()
      },
    },
  ];

  const edges: Edge[] = [
    { id: 'e1-2', source: '1', target: '2', type: 'deletable' },
    { id: 'e2-3', source: '2', target: '3', type: 'deletable' },
    { id: 'e3-5', source: '3', target: '5', type: 'deletable' },
    { id: 'e4-5', source: '4', target: '5', type: 'deletable' },
    { id: 'e3-6', source: '3', target: '6', type: 'deletable' },
    { id: 'e3-7', source: '3', target: '7', type: 'deletable' },
    { id: 'e6-7', source: '6', target: '7', type: 'deletable' },
    { id: 'e7-8', source: '7', target: '8', type: 'deletable' },
    { id: 'e8-10', source: '8', target: '10', type: 'deletable' },
    { id: 'e9-10', source: '9', target: '10', type: 'deletable' },
  ];

  return { nodes, edges };
};
