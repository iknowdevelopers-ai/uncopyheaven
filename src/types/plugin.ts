/**
 * Tuff plugin type definitions.
 * Imports core types from @talex-touch/utils/plugin and @talex-touch/utils/plugin/sdk.
 */

import type {
  BoxItemsAPI,
  BoxSDK,
  DivisionBoxSDK,
  FeatureSDK,
  IClipboardManager,
  IFeaturesManager,
  ILogger,
  IPluginChannelBridge,
  IPluginInfoManager,
  ISearchManager,
  IStorageManager,
  MetaSDK,
  PowerSDK,
  RecommendSDK,
} from '@talex-touch/utils/plugin/sdk'

export type { TuffInputType, TuffQuery, TuffQueryInput } from '@talex-touch/utils'
export type { IPluginFeature } from '@talex-touch/utils/plugin'
export type {
  BoxItemsAPI,
  BoxSDK,
  DivisionBoxSDK,
  FeatureSDK,
  IClipboardManager,
  IFeaturesManager,
  ILogger,
  IPluginChannelBridge,
  IPluginInfoManager,
  IPluginLifecycle,
  IPluginUtils,
  ISearchManager,
  IStorageManager,
  MetaSDK,
  PowerSDK,
  RecommendSDK,
} from '@talex-touch/utils/plugin/sdk'

// Re-export types for use in JSDoc
export type { IPluginLifecycle as PluginLifecycle } from '@talex-touch/utils/plugin/sdk'

type PluginApi = IPluginInfoManager & {
  feature: FeatureSDK
  box: BoxSDK
  storage: IStorageManager
  search: ISearchManager
  divisionBox: DivisionBoxSDK
  meta: MetaSDK
  power: PowerSDK
  recommend: RecommendSDK
}

/* eslint-disable vars-on-top */
declare global {

  var plugin: PluginApi
  var feature: FeatureSDK
  var box: BoxSDK
  var storage: IStorageManager
  var clipboard: IClipboardManager
  var http: any
  var channel: IPluginChannelBridge
  var logger: ILogger
  var $event: any
  var dialog: any
  var divisionBox: DivisionBoxSDK
  var meta: MetaSDK
  var power: PowerSDK
  var recommend: RecommendSDK
  var features: IFeaturesManager
  var boxItems: BoxItemsAPI
  var openUrl: (url: string) => void

  var TuffItemBuilder: new (id: string) => any

  var URLSearchParams: typeof URLSearchParams

  interface Window {
    plugin: PluginApi
    feature: FeatureSDK
    box: BoxSDK
    storage: IStorageManager
    clipboard: IClipboardManager
    http: any
    channel: IPluginChannelBridge
    logger: ILogger
    $event: any
    dialog: any
    divisionBox: DivisionBoxSDK
    meta: MetaSDK
    power: PowerSDK
    recommend: RecommendSDK
    features: IFeaturesManager
    boxItems: BoxItemsAPI
    openUrl: (url: string) => void
    TuffItemBuilder: new (id: string) => any
    URLSearchParams: typeof URLSearchParams
  }
}
/* eslint-enable vars-on-top */
