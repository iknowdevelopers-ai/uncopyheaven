/**
 * @typedef {import('@talex-touch/utils/plugin/sdk').IPluginUtils} TuffUtil
 * @typedef {import('@talex-touch/utils/plugin').IPluginFeature} TuffFeature
 * @typedef {import('@talex-touch/utils/plugin/sdk').IPluginLifecycle} PluginLifecycle
 * @typedef {import('@talex-touch/utils').TuffQuery} TuffQuery
 */

const { plugin, logger, TuffItemBuilder } = globalThis

/**
 * Resolve the text query from string or TuffQuery.
 * @param {string | TuffQuery} query - The raw query payload
 * @returns {string} Normalized text query
 */
function resolveQueryText(query) {
  if (typeof query === 'string') {
    return query
  }
  if (query && typeof query.text === 'string') {
    return query.text
  }
  return ''
}

/**
 * Mocks a translation operation.
 * @param {string} text - The text to translate
 * @returns {Promise<{text: string, from: string, to: string}>} Returns the translation result object
 */
async function mockTranslate(text) {
  const isChinese = /[\u4E00-\u9FFF]/.test(text)
  const from = isChinese ? 'zh' : 'en'
  const to = isChinese ? 'en' : 'zh'

  return {
    text: `Translated: ${text}`,
    from,
    to,
  }
}

/**
 * Handles translation functionality.
 * @param {string} featureId - The feature ID
 * @param {string | TuffQuery} query - The query string or payload
 * @param {AbortSignal} signal - The abort signal
 * @returns {Promise<void>}
 */
async function handleTranslation(featureId, query, signal) {
  const text = resolveQueryText(query).trim()
  plugin.feature.clearItems()

  if (!text) {
    return
  }

  try {
    const translation = await mockTranslate(text, signal)
    const item = new TuffItemBuilder(text)
      .setSource('plugin', 'plugin-features')
      .setTitle(translation.text)
      .setSubtitle(`Mock Translate: ${translation.from} → ${translation.to}`)
      .setIcon({ type: 'file', value: 'assets/logo.svg' })
      .addTag({ text: 'Translation', color: 'primary' })
      .build()

    plugin.feature.pushItems([item])
  }
  catch (error) {
    logger.error('Translation failed:', error)
    const message = error instanceof Error ? error.message : String(error)
    const errorItem = new TuffItemBuilder('error-item')
      .setSource('plugin', 'plugin-features')
      .setTitle('Translation Failed')
      .setSubtitle(message)
      .setIcon({ type: 'file', value: 'assets/logo.svg' })
      .addTag({ text: 'Error', color: 'danger' })
      .build()
    plugin.feature.pushItems([errorItem])
  }
}

/** @type {PluginLifecycle} */
const pluginLifecycle = {
  /**
   * Called when a feature is triggered.
   * @param {string} featureId - The feature ID
   * @param {string | TuffQuery} query - The query string or payload
   * @param {TuffFeature} feature - The feature configuration
   * @param {AbortSignal} signal - The abort signal
   */
  async onFeatureTriggered(featureId, query, feature, signal) {
    if (featureId === 'touch-translate') {
      await handleTranslation(featureId, query, signal)
    }
  },
}

module.exports = pluginLifecycle
