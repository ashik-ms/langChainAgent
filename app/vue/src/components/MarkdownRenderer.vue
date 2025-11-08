<template>
  <div class="markdown-content" v-html="renderedContent"></div>
</template>

<script>
import { marked } from 'marked'

export default {
  name: 'MarkdownRenderer',
  props: {
    content: {
      type: String,
      required: true
    }
  },
  computed: {
    renderedContent() {
      return marked(this.content)
    }
  }
}
</script>

<style scoped>
.markdown-content {
  line-height: 1.6;
}
.markdown-content :deep(h1) {
  font-size: 2em;
  margin-bottom: 0.5em;
}
.markdown-content :deep(h2) {
  font-size: 1.5em;
  margin-bottom: 0.5em;
}
.markdown-content :deep(p) {
  margin-bottom: 1em;
}
.markdown-content :deep(ul), .markdown-content :deep(ol) {
  margin-bottom: 1em;
  padding-left: 2em;
}
.markdown-content :deep(code) {
  background-color: #f3f4f6;
  padding: 0.2em 0.4em;
  border-radius: 0.25em;
}
.markdown-content :deep(pre) {
  background-color: #f3f4f6;
  padding: 1em;
  border-radius: 0.5em;
  overflow-x: auto;
  margin-bottom: 1em;
}
</style>
