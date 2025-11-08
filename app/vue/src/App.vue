<template>
  <div id="app">
    <div class="container" :class="{ 'flex items-center justify-center': outputs.length === 0 }">
      <div class="w-full">
        <h1 v-if="outputs.length === 0" class="text-4xl text-center mb-5">
          What do you want to know?
        </h1>
        <TextArea 
          v-model="inputText"
          :is-generating="isGenerating"
          @submit="handleSubmit" 
        />
        <div v-for="(output, index) in outputs" :key="index">
          <Output :output="output" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import TextArea from './components/TextArea.vue'
import Output from './components/Output.vue'
import { ref } from 'vue'

export default {
  name: 'App',
  components: {
    TextArea,
    Output
  },
  data() {
    return {
      inputText: '',
      outputs: [],
      isGenerating: false
    }
  },
  methods: {
    async handleSubmit(text) {
      const newOutput = {
        question: text,
        steps: [],
        result: {
          answer: '',
          tools_used: []
        }
      }

      this.outputs.push(newOutput)
      this.isGenerating = true
      this.inputText = ''

      try {
        const response = await fetch('http://localhost:8000/invoke', {
          method: 'POST',
          headers: {
            'Accept': 'text/event-stream',
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: `content=${encodeURIComponent(text)}`
        })

        if (!response.ok) throw new Error('API request failed')

        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''

        while (true) {
          const { value, done } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() || ''

          for (const line of lines) {
            if (line.trim() === '') continue

            if (line.includes('</step>')) {
              continue
            }

            if (line.includes('<step>')) {
              const nameMatch = line.match(/<step_name>(.*?)<\/step_name>/)
              if (nameMatch) {
                newOutput.steps.push({
                  name: nameMatch[1],
                  result: ''
                })
              }
              continue
            }

            try {
              const parsedData = JSON.parse(line)
              const currentStep = newOutput.steps[newOutput.steps.length - 1]

              if (parsedData.output) {
                if (currentStep) {
                  currentStep.result = parsedData.output
                }
              }

              if (parsedData.final_answer) {
                newOutput.result.answer = parsedData.final_answer
              }

              if (parsedData.tools_used) {
                newOutput.result.tools_used = parsedData.tools_used
              }
            } catch (e) {
              // If not JSON, treat as raw text
              const currentStep = newOutput.steps[newOutput.steps.length - 1]
              if (currentStep && !currentStep.result) {
                currentStep.result = line
              } else {
                newOutput.result.answer += line
              }
            }
          }
        }
      } catch (error) {
        console.error('Error:', error)
        newOutput.result.answer = 'An error occurred while processing your request.'
      } finally {
        this.isGenerating = false
      }
    }
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  padding: 2rem;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 1rem;
}

h1 {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 2rem;
  color: #2c3e50;
}
</style>
