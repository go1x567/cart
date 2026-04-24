import { App, MarkdownView, Notice, Plugin } from 'obsidian'

export default class CartObsidianBridge extends Plugin {
  async onload() {
    this.addCommand({
      id: 'send-selection-to-cart',
      name: 'Send selection to Cart',
      editorCallback: (editor, view) => {
        const selected = editor.getSelection().trim()
        const filePath = this.getCurrentFilePath(view)
        if (!selected) {
          return
        }
        this.sendToCart(selected, filePath)
      }
    })

    this.addCommand({
      id: 'send-selection-to-cart-context',
      name: 'Send selection to Cart (context menu)',
      editorCallback: (editor, view) => {
        const selected = editor.getSelection().trim()
        const filePath = this.getCurrentFilePath(view)
        if (!selected) {
          return
        }
        this.sendToCart(selected, filePath)
      }
    })
  }

  getCurrentFilePath(view: MarkdownView) {
    return view?.file?.path || ''
  }

  async sendToCart(text: string, sourceNote: string) {
    try {
      await fetch('http://localhost:3333/api/obsidian', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, sourceNote })
      })
      new Notice('Отправлено в Cart')
    } catch (error) {
      console.error('Cart Obsidian Bridge error', error)
      new Notice('Не удалось отправить в Cart')
    }
  }
}
