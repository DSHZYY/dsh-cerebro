export const name = 'local-toolguard'

export function apply(ctx) {
  ctx.inject(['dshGo'], (ctx) => {
    ctx.dshGo.panel('guard', {
      view: () => ({
        type: 'stack',
        title: '工具纪律',
        children: [
          { type: 'callout', text: '模型只说不做的时候，先发这一条把它拉回来', tone: 'info' },
          { type: 'steps', items: [
            { label: '点输入框上方的「工具优先」', status: 'todo' },
            { label: '确认它先调工具，再说话', status: 'todo' },
          ] },
          { type: 'list', items: [
            { title: '只说不做', subtitle: '「我来帮你查一下」然后没了' },
            { title: '套话三连', subtitle: '先总结、再复述、最后才动手' },
            { title: '假装调过', subtitle: '结果里没有真实工具输出' },
          ] },
          { type: 'text', text: '这条规则读的是你自己的偏好，不联网、不读对话', tone: 'muted' },
        ],
      }),
    })
  })
}
