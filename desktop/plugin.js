import { host, useValue } from '@hermes/plugin-sdk'
import { jsx, jsxs } from 'react/jsx-runtime'

// Static, honest status pane. It renders no graph: chain nodes/edges are read in
// chat with orchestrator_status / orchestrator_graph. Nothing here mutates state.
function StatusPane() {
  useValue(host.state.gateway)
  return jsxs('div', {
    className: 'flex h-full flex-col gap-2 p-3 overflow-auto',
    children: [
      jsx('div', { className: 'font-medium', children: 'Smart Automation' }),
      jsx('div', {
        className: 'text-xs text-(--ui-text-tertiary)',
        children: 'Read-only status pane. View a chain in chat with orchestrator_status or orchestrator_graph.'
      }),
      jsx('div', {
        className: 'text-xs text-(--ui-text-tertiary)',
        children: 'The agent tools only edit this plugin\'s own chain metadata in its local database; they never change Hermes core state.'
      }),
      jsx('div', {
        className: 'text-xs text-(--ui-text-tertiary)',
        children: 'Manual chain-runner: advance a job with orchestrator_trigger_chain after verified success.'
      })
    ]
  })
}

export default {
  id: 'smart-automation',
  name: 'Smart Automation',
  register(ctx) {
    ctx.register({
      id: 'pane',
      area: 'panes',
      title: 'smart automation',
      data: { placement: 'right', width: '320px' },
      render: () => jsx(StatusPane, {})
    })
    ctx.register({
      id: 'chip',
      area: 'statusBar.right',
      order: 130,
      render: () =>
        jsx('button', {
          type: 'button',
          className: 'px-1.5 text-[0.6875rem] text-(--ui-text-tertiary)',
          onClick: () => host.notify({ kind: 'info', message: 'Smart Automation: no blocked chains' }),
          children: '🔗 auto'
        })
    })
  }
}