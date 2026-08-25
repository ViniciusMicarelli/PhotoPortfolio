import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'

class NodeFileReader {
  result = null
  onloadend = null
  onerror = null

  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((buffer) => {
      this.result = buffer
      this.onloadend?.()
    }).catch((error) => this.onerror?.(error))
  }
}

globalThis.FileReader = NodeFileReader

const inputUrl = new URL('../component-drop/assets/3D/camera.obj', import.meta.url)
const outputUrl = new URL('../component-drop/assets/3D/camera.glb', import.meta.url)
const source = await readFile(fileURLToPath(inputUrl), 'utf8')
const object = new OBJLoader().parse(source)

const binary = await new Promise((resolve, reject) => {
  new GLTFExporter().parse(object, resolve, reject, {
    binary: true,
    onlyVisible: true,
    includeCustomExtensions: false,
  })
})

await writeFile(fileURLToPath(outputUrl), Buffer.from(binary))
console.log(`Created ${fileURLToPath(outputUrl)}`)
