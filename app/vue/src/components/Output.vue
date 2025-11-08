<template>
  <div class="output-container">
    <div class="question">
      <strong>Question:</strong> {{ output.question }}
    </div>
    <div v-if="output.steps && output.steps.length > 0" class="steps">
      <h4>Steps:</h4>
      <div v-for="(step, index) in output.steps" :key="index" class="step">
        <strong>{{ step.name }}</strong>
        <pre v-if="step.result">{{ JSON.stringify(step.result, null, 2) }}</pre>
      </div>
    </div>
    <div class="answer">
      <strong>Answer:</strong>
      <div class="answer-content">{{ output.result.answer }}</div>
    </div>
    <div v-if="output.result.tools_used.length > 0" class="tools">
      <strong>Tools Used:</strong>
      <ul>
        <li v-for="(tool, index) in output.result.tools_used" :key="index">
          {{ tool }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Output',
  props: {
    output: {
      type: Object,
      required: true,
      validator: function(obj) {
        return (
          obj.question !== undefined &&
          obj.steps !== undefined &&
          obj.result !== undefined &&
          obj.result.answer !== undefined &&
          obj.result.tools_used !== undefined
        )
      }
    }
  }
}
</script>

<style>
.output-container {
  margin-top: 1rem;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 0.5rem;
  border: 1px solid #dee2e6;
}

.question {
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.steps {
  margin: 1rem 0;
}

.step {
  margin: 0.5rem 0;
  padding: 0.5rem;
  background-color: #fff;
  border-radius: 0.25rem;
}

.answer {
  margin: 1rem 0;
}

.answer-content {
  margin-top: 0.5rem;
  white-space: pre-wrap;
  font-family: monospace;
  line-height: 1.5;
}

.tools {
  margin-top: 1rem;
  font-size: 0.9rem;
}

.tools ul {
  list-style: disc;
  margin-left: 1.5rem;
  margin-top: 0.5rem;
}

pre {
  background-color: #f1f1f1;
  padding: 0.5rem;
  border-radius: 0.25rem;
  overflow-x: auto;
  font-size: 0.9rem;
}
</style>
