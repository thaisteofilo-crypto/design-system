let input = ''
process.stdin.setEncoding('utf8')
process.stdin.on('data', chunk => { input += chunk })
process.stdin.on('end', () => {
  let data
  try { data = JSON.parse(input) } catch { process.exit(0) }

  const filePath = (data.tool_input?.file_path || '').replace(/\\/g, '/')

  const inComponents = filePath.includes('src/components/')
  const inUi = filePath.includes('src/components/ui/')
  const isComponent = /\.(tsx|ts)$/.test(filePath)
  const isStory = filePath.includes('.stories.')

  if (inComponents && !inUi && isComponent && !isStory) {
    const filename = filePath.split('/').pop()
    const name = filename.replace(/\.(tsx|ts)$/, '')
    const storyPath = `src/stories/${name}.stories.tsx`

    process.stdout.write(JSON.stringify({
      hookSpecificOutput: {
        hookEventName: 'PostToolUse',
        additionalContext: `Novo componente criado em '${filePath}'. Gere automaticamente uma Storybook story em '${storyPath}' documentando suas props e variantes.`
      }
    }))
  }
})
