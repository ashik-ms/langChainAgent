<template>
  <div class="textarea-container">
    <textarea
      v-model="localInput"
      :disabled="isGenerating"
      @keydown.enter.prevent="handleEnter"
      placeholder="Type your question here..."
      rows="4"
      class="input-area"
    ></textarea>
    <button 
      @click="handleSubmit"
      :disabled="isGenerating || !localInput.trim()"
      class="submit-button"
    >
      {{ isGenerating ? 'Generating...' : 'Submit' }}
    </button>
  </div>
</template>

<script>
export default {
  name: 'TextArea',
  props: {
    modelValue: String,
    isGenerating: Boolean
  },
  data() {
    return {
      localInput: this.modelValue
    }
  },
  methods: {
    handleEnter(e) {
      if (!e.shiftKey && !this.isGenerating && this.localInput.trim()) {
        this.handleSubmit()
      }
    },
    handleSubmit() {
      if (!this.isGenerating && this.localInput.trim()) {
        this.$emit('submit', this.localInput)
        this.localInput = ''
      }
    }
  },
  watch: {
    localInput(value) {
      this.$emit('update:modelValue', value)
    },
    modelValue(value) {
      this.localInput = value
    }
  }
}
</script>

<style>
.textarea-container {
  position: relative;
  width: 100%;
  margin-bottom: 1rem;
}

.input-area {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ccc;
  border-radius: 0.375rem;
  font-size: 1rem;
  resize: vertical;
  margin-bottom: 0.5rem;
}

.submit-button {
  padding: 0.5rem 1rem;
  background-color: #4F46E5;
  color: white;
  border: none;
  border-radius: 0.375rem;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;
}

.submit-button:hover {
  background-color: #4338CA;
}

.submit-button:disabled {
  background-color: #9CA3AF;
  cursor: not-allowed;
}
</style>
