// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles

(function (modules, entry, mainEntry, parcelRequireName, externals, distDir, publicUrl, devServer) {
  const globalObject =
    typeof globalThis !== 'undefined'
      ? globalThis
      : typeof self !== 'undefined'
        ? self
        : typeof window !== 'undefined'
          ? window
          : typeof global !== 'undefined'
            ? global
            : {}

  // Save the require from previous bundle to this closure if any
  const previousRequire =
    typeof globalObject[parcelRequireName] === 'function' && globalObject[parcelRequireName]

  const importMap = previousRequire.i || {}
  const cache = previousRequire.cache || {}
  // Do not use `require` to prevent Webpack from trying to bundle this call
  const nodeRequire =
    typeof module !== 'undefined' &&
    typeof module.require === 'function' &&
    module.require.bind(module)

  function newRequire (name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        if (externals[name]) {
          return externals[name]
        }
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        const currentRequire =
          typeof globalObject[parcelRequireName] === 'function' && globalObject[parcelRequireName]
        if (!jumped && currentRequire) {
          return currentRequire(name, true)
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true)
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name)
        }

        const err = new Error("Cannot find module '" + name + "'")
        err.code = 'MODULE_NOT_FOUND'
        throw err
      }

      localRequire.resolve = resolve
      localRequire.cache = {}

      const module = (cache[name] = new newRequire.Module(name))

      modules[name][0].call(module.exports, localRequire, module, module.exports, globalObject)
    }

    return cache[name].exports

    function localRequire (x) {
      const res = localRequire.resolve(x)
      if (res === false) {
        return {}
      }
      // Synthesize a module to follow re-exports.
      if (Array.isArray(res)) {
        const m = { __esModule: true }
        res.forEach(function (v) {
          const key = v[0]
          const id = v[1]
          const exp = v[2] || v[0]
          const x = newRequire(id)
          if (key === '*') {
            Object.keys(x).forEach(function (key) {
              if (
                key === 'default' ||
                key === '__esModule' ||
                Object.prototype.hasOwnProperty.call(m, key)
              ) {
                return
              }

              Object.defineProperty(m, key, {
                enumerable: true,
                get: function () {
                  return x[key]
                },
              })
            })
          } else if (exp === '*') {
            Object.defineProperty(m, key, {
              enumerable: true,
              value: x,
            })
          } else {
            Object.defineProperty(m, key, {
              enumerable: true,
              get: function () {
                if (exp === 'default') {
                  return x.__esModule ? x.default : x
                }
                return x[exp]
              },
            })
          }
        })
        return m
      }
      return newRequire(res)
    }

    function resolve (x) {
      const id = modules[name][1][x]
      return id != null ? id : x
    }
  }

  function Module (moduleName) {
    this.id = moduleName
    this.bundle = newRequire
    this.require = nodeRequire
    this.exports = {}
  }

  newRequire.isParcelRequire = true
  newRequire.Module = Module
  newRequire.modules = modules
  newRequire.cache = cache
  newRequire.parent = previousRequire
  newRequire.distDir = distDir
  newRequire.publicUrl = publicUrl
  newRequire.devServer = devServer
  newRequire.i = importMap
  newRequire.register = function (id, exports) {
    modules[id] = [
      function (require, module) {
        module.exports = exports
      },
      {},
    ]
  }

  // Only insert newRequire.load when it is actually used.
  // The code in this file is linted against ES5, so dynamic import is not allowed.
  // INSERT_LOAD_HERE

  Object.defineProperty(newRequire, 'root', {
    get: function () {
      return globalObject[parcelRequireName]
    },
  })

  globalObject[parcelRequireName] = newRequire

  for (let i = 0; i < entry.length; i++) {
    newRequire(entry[i])
  }

  if (mainEntry) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    const mainExports = newRequire(mainEntry)

    // CommonJS
    if (typeof exports === 'object' && typeof module !== 'undefined') {
      module.exports = mainExports

      // RequireJS
    } else if (typeof define === 'function' && define.amd) {
      define(function () {
        return mainExports
      })
    }
  }
})(
  {
    '1y3be': [
      function (require, module, exports, __globalThis) {
        const global = arguments[3]
        const HMR_HOST = null
        const HMR_PORT = null
        const HMR_SERVER_PORT = 1234
        const HMR_SECURE = false
        const HMR_ENV_HASH = '439701173a9199ea'
        const HMR_USE_SSE = false
        module.bundle.HMR_BUNDLE_ID = '4943a1030f289648';
        ('use strict')
        /* global HMR_HOST, HMR_PORT, HMR_SERVER_PORT, HMR_ENV_HASH, HMR_SECURE, HMR_USE_SSE, chrome, browser, __parcel__import__, __parcel__importScripts__, ServiceWorkerGlobalScope */ /*::
import type {
  HMRAsset,
  HMRMessage,
} from '@parcel/reporter-dev-server/src/HMRServer.js';
interface ParcelRequire {
  (string): mixed;
  cache: {|[string]: ParcelModule|};
  hotData: {|[string]: mixed|};
  Module: any;
  parent: ?ParcelRequire;
  isParcelRequire: true;
  modules: {|[string]: [Function, {|[string]: string|}]|};
  HMR_BUNDLE_ID: string;
  root: ParcelRequire;
}
interface ParcelModule {
  hot: {|
    data: mixed,
    accept(cb: (Function) => void): void,
    dispose(cb: (mixed) => void): void,
    // accept(deps: Array<string> | string, cb: (Function) => void): void,
    // decline(): void,
    _acceptCallbacks: Array<(Function) => void>,
    _disposeCallbacks: Array<(mixed) => void>,
  |};
}
interface ExtensionContext {
  runtime: {|
    reload(): void,
    getURL(url: string): string;
    getManifest(): {manifest_version: number, ...};
  |};
}
declare var module: {bundle: ParcelRequire, ...};
declare var HMR_HOST: string;
declare var HMR_PORT: string;
declare var HMR_SERVER_PORT: string;
declare var HMR_ENV_HASH: string;
declare var HMR_SECURE: boolean;
declare var HMR_USE_SSE: boolean;
declare var chrome: ExtensionContext;
declare var browser: ExtensionContext;
declare var __parcel__import__: (string) => Promise<void>;
declare var __parcel__importScripts__: (string) => Promise<void>;
declare var globalThis: typeof self;
declare var ServiceWorkerGlobalScope: Object;
*/ const OVERLAY_ID = '__parcel__error__overlay__'
        const OldModule = module.bundle.Module
        function Module (moduleName) {
          OldModule.call(this, moduleName)
          this.hot = {
            data: module.bundle.hotData[moduleName],
            _acceptCallbacks: [],
            _disposeCallbacks: [],
            accept: function (fn) {
              this._acceptCallbacks.push(fn || function () {})
            },
            dispose: function (fn) {
              this._disposeCallbacks.push(fn)
            },
          }
          module.bundle.hotData[moduleName] = undefined
        }
        module.bundle.Module = Module
        module.bundle.hotData = {}
        let checkedAssets /*: {|[string]: boolean|} */
        let disposedAssets /*: {|[string]: boolean|} */
        let assetsToDispose /*: Array<[ParcelRequire, string]> */
        let assetsToAccept /*: Array<[ParcelRequire, string]> */
        let bundleNotFound = false
        function getHostname () {
          return (
            HMR_HOST ||
            (typeof location !== 'undefined' && location.protocol.indexOf('http') === 0
              ? location.hostname
              : 'localhost')
          )
        }
        function getPort () {
          return HMR_PORT || (typeof location !== 'undefined' ? location.port : HMR_SERVER_PORT)
        }

        let WebSocket = globalThis.WebSocket
        if (!WebSocket && typeof module.bundle.root === 'function') {
          try {
            WebSocket = module.bundle.root('ws')
          } catch {
          // ignore.
          }
        }
        const hostname = getHostname()
        const port = getPort()
        const protocol =
          HMR_SECURE ||
          (typeof location !== 'undefined' &&
            location.protocol === 'https:' &&
            !['localhost', '127.0.0.1', '0.0.0.0'].includes(hostname))
            ? 'wss'
            : 'ws'

        const parent = module.bundle.parent
        if (!parent || !parent.isParcelRequire) {
          // Web extension context
          var extCtx =
            typeof browser === 'undefined'
              ? typeof chrome === 'undefined'
                ? null
                : chrome
              : browser
          // Safari doesn't support sourceURL in error stacks.
          // eval may also be disabled via CSP, so do a quick check.
          var supportsSourceURL = false
          try {
            (0, eval)('throw new Error("test"); //# sourceURL=test.js')
          } catch (err) {
            supportsSourceURL = err.stack.includes('test.js')
          }
          let ws
          if (HMR_USE_SSE) ws = new EventSource('/__parcel_hmr')
          else {
            try {
            // If we're running in the dev server's node runner, listen for messages on the parent port.
              const { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any */
              if (workerData !== null && workerData !== void 0 && workerData.__parcel) {
                parentPort.on('message', async message => {
                  try {
                    await handleMessage(message)
                    parentPort.postMessage('updated')
                  } catch {
                    parentPort.postMessage('restart')
                  }
                })
                // After the bundle has finished running, notify the dev server that the HMR update is complete.
                queueMicrotask(() => parentPort.postMessage('ready'))
              }
            } catch {
              if (typeof WebSocket !== 'undefined') {
                try {
                  ws = new WebSocket(protocol + '://' + hostname + (port ? ':' + port : '') + '/')
                } catch (err) {
                // Ignore cloudflare workers error.
                  if (
                    err.message &&
                    !err.message.includes('Disallowed operation called within global scope')
                  ) { console.error(err.message) }
                }
              }
            }
          }
          if (ws) {
            // $FlowFixMe
            ws.onmessage = async function (event /*: {data: string, ...} */) {
              const data /*: HMRMessage */ = JSON.parse(event.data)
              await handleMessage(data)
            }
            if (ws instanceof WebSocket) {
              ws.onerror = function (e) {
                if (e.message) console.error(e.message)
              }
              ws.onclose = function () {
                console.warn('[parcel] \uD83D\uDEA8 Connection to the HMR server was lost')
              }
            }
          }
        }
        async function handleMessage (data /*: HMRMessage */) {
          checkedAssets = {} /*: {|[string]: boolean|} */
          disposedAssets = {} /*: {|[string]: boolean|} */
          assetsToAccept = []
          assetsToDispose = []
          bundleNotFound = false
          if (data.type === 'reload') fullReload()
          else if (data.type === 'update') {
            // Remove error overlay if there is one
            if (typeof document !== 'undefined') removeErrorOverlay()
            const assets = data.assets
            // Handle HMR Update
            let handled = assets.every(asset => {
              return (
                asset.type === 'css' ||
                (asset.type === 'js' &&
                  hmrAcceptCheck(module.bundle.root, asset.id, asset.depsByBundle))
              )
            })
            // Dispatch a custom event in case a bundle was not found. This might mean
            // an asset on the server changed and we should reload the page. This event
            // gives the client an opportunity to refresh without losing state
            // (e.g. via React Server Components). If e.preventDefault() is not called,
            // we will trigger a full page reload.
            if (
              handled &&
              bundleNotFound &&
              assets.some(a => a.envHash !== HMR_ENV_HASH) &&
              typeof window !== 'undefined' &&
              typeof CustomEvent !== 'undefined'
            ) {
              handled = !window.dispatchEvent(
                new CustomEvent('parcelhmrreload', {
                  cancelable: true,
                })
              )
            }
            if (handled) {
              console.clear()
              // Dispatch custom event so other runtimes (e.g React Refresh) are aware.
              if (typeof window !== 'undefined' && typeof CustomEvent !== 'undefined') { window.dispatchEvent(new CustomEvent('parcelhmraccept')) }
              await hmrApplyUpdates(assets)
              hmrDisposeQueue()
              // Run accept callbacks. This will also re-execute other disposed assets in topological order.
              const processedAssets = {}
              for (let i = 0; i < assetsToAccept.length; i++) {
                const id = assetsToAccept[i][1]
                if (!processedAssets[id]) {
                  hmrAccept(assetsToAccept[i][0], id)
                  processedAssets[id] = true
                }
              }
            } else fullReload()
          }
          if (data.type === 'error') {
            // Log parcel errors to console
            for (const ansiDiagnostic of data.diagnostics.ansi) {
              const stack = ansiDiagnostic.codeframe
                ? ansiDiagnostic.codeframe
                : ansiDiagnostic.stack
              console.error(
                '\uD83D\uDEA8 [parcel]: ' +
                  ansiDiagnostic.message +
                  '\n' +
                  stack +
                  '\n\n' +
                  ansiDiagnostic.hints.join('\n')
              )
            }
            if (typeof document !== 'undefined') {
              // Render the fancy html overlay
              removeErrorOverlay()
              const overlay = createErrorOverlay(data.diagnostics.html)
              // $FlowFixMe
              document.body.appendChild(overlay)
            }
          }
        }
        function removeErrorOverlay () {
          const overlay = document.getElementById(OVERLAY_ID)
          if (overlay) {
            overlay.remove()
            console.log('[parcel] \u2728 Error resolved')
          }
        }
        function createErrorOverlay (diagnostics) {
          const overlay = document.createElement('div')
          overlay.id = OVERLAY_ID
          let errorHTML =
            '<div style="background: black; opacity: 0.85; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; font-family: Menlo, Consolas, monospace; z-index: 9999;">'
          for (const diagnostic of diagnostics) {
            const stack = diagnostic.frames.length
              ? diagnostic.frames.reduce((p, frame) => {
                return `${p}
<a href="${protocol === 'wss' ? 'https' : 'http'}://${hostname}:${port}/__parcel_launch_editor?file=${encodeURIComponent(frame.location)}" style="text-decoration: underline; color: #888" onclick="fetch(this.href); return false">${frame.location}</a>
${frame.code}`
              }, '')
              : diagnostic.stack
            errorHTML += `
      <div>
        <div style="font-size: 18px; font-weight: bold; margin-top: 20px;">
          \u{1F6A8} ${diagnostic.message}
        </div>
        <pre>${stack}</pre>
        <div>
          ${diagnostic.hints.map(hint => '<div>\uD83D\uDCA1 ' + hint + '</div>').join('')}
        </div>
        ${diagnostic.documentation ? `<div>\u{1F4DD} <a style="color: violet" href="${diagnostic.documentation}" target="_blank">Learn more</a></div>` : ''}
      </div>
    `
          }
          errorHTML += '</div>'
          overlay.innerHTML = errorHTML
          return overlay
        }
        function fullReload () {
          if (typeof location !== 'undefined' && 'reload' in location) location.reload()
          else if (
            typeof extCtx !== 'undefined' &&
            extCtx &&
            extCtx.runtime &&
            extCtx.runtime.reload
          ) { extCtx.runtime.reload() } else {
            try {
              const { workerData, parentPort } = module.bundle.root('node:worker_threads') /*: any */
              if (workerData !== null && workerData !== void 0 && workerData.__parcel) { parentPort.postMessage('restart') }
            } catch (err) {
              console.error(
                '[parcel] \u26A0\uFE0F An HMR update was not accepted. Please restart the process.'
              )
            }
          }
        }
        function getParents (bundle, id) /*: Array<[ParcelRequire, string]> */ {
          const modules = bundle.modules
          if (!modules) return []
          let parents = []
          let k, d, dep
          for (k in modules) {
            for (d in modules[k][1]) {
              dep = modules[k][1][d]
              if (dep === id || (Array.isArray(dep) && dep[dep.length - 1] === id)) { parents.push([bundle, k]) }
            }
          }
          if (bundle.parent) parents = parents.concat(getParents(bundle.parent, id))
          return parents
        }
        function updateLink (link) {
          const href = link.getAttribute('href')
          if (!href) return
          const newLink = link.cloneNode()
          newLink.onload = function () {
            if (link.parentNode !== null)
            // $FlowFixMe
            { link.parentNode.removeChild(link) }
          }
          newLink.setAttribute(
            'href', // $FlowFixMe
            href.split('?')[0] + '?' + Date.now()
          )
          // $FlowFixMe
          link.parentNode.insertBefore(newLink, link.nextSibling)
        }
        let cssTimeout = null
        function reloadCSS () {
          if (cssTimeout || typeof document === 'undefined') return
          cssTimeout = setTimeout(function () {
            const links = document.querySelectorAll('link[rel="stylesheet"]')
            for (let i = 0; i < links.length; i++) {
              // $FlowFixMe[incompatible-type]
              const href /*: string */ = links[i].getAttribute('href')
              const hostname = getHostname()
              const servedFromHMRServer =
                hostname === 'localhost'
                  ? new RegExp('^(https?:\\/\\/(0.0.0.0|127.0.0.1)|localhost):' + getPort()).test(
                    href
                  )
                  : href.indexOf(hostname + ':' + getPort())
              const absolute =
                /^https?:\/\//i.test(href) &&
                href.indexOf(location.origin) !== 0 &&
                !servedFromHMRServer
              if (!absolute) updateLink(links[i])
            }
            cssTimeout = null
          }, 50)
        }
        function hmrDownload (asset) {
          if (asset.type === 'js') {
            if (typeof document !== 'undefined') {
              const script = document.createElement('script')
              script.src = asset.url + '?t=' + Date.now()
              if (asset.outputFormat === 'esmodule') script.type = 'module'
              return new Promise((resolve, reject) => {
                let _document$head
                script.onload = () => resolve(script)
                script.onerror = reject;
                (_document$head = document.head) === null ||
                  _document$head === void 0 ||
                  _document$head.appendChild(script)
              })
            } else if (typeof importScripts === 'function') {
              // Worker scripts
              if (asset.outputFormat === 'esmodule') return import(asset.url + '?t=' + Date.now())
              else {
                return new Promise((resolve, reject) => {
                  try {
                    importScripts(asset.url + '?t=' + Date.now())
                    resolve()
                  } catch (err) {
                    reject(err)
                  }
                })
              }
            }
          }
        }
        async function hmrApplyUpdates (assets) {
          global.parcelHotUpdate = Object.create(null)
          let scriptsToRemove
          try {
            // If sourceURL comments aren't supported in eval, we need to load
            // the update from the dev server over HTTP so that stack traces
            // are correct in errors/logs. This is much slower than eval, so
            // we only do it if needed (currently just Safari).
            // https://bugs.webkit.org/show_bug.cgi?id=137297
            // This path is also taken if a CSP disallows eval.
            if (!supportsSourceURL) {
              const promises = assets.map(asset => {
                let _hmrDownload
                return (_hmrDownload = hmrDownload(asset)) === null || _hmrDownload === void 0
                  ? void 0
                  : _hmrDownload.catch(err => {
                    // Web extension fix
                    if (
                      extCtx &&
                        extCtx.runtime &&
                        extCtx.runtime.getManifest().manifest_version == 3 &&
                        typeof ServiceWorkerGlobalScope !== 'undefined' &&
                        global instanceof ServiceWorkerGlobalScope
                    ) {
                      extCtx.runtime.reload()
                      return
                    }
                    throw err
                  })
              })
              scriptsToRemove = await Promise.all(promises)
            }
            assets.forEach(function (asset) {
              hmrApply(module.bundle.root, asset)
            })
          } finally {
            delete global.parcelHotUpdate
            if (scriptsToRemove) {
              scriptsToRemove.forEach(script => {
                if (script) {
                  let _document$head2;
                  (_document$head2 = document.head) === null ||
                    _document$head2 === void 0 ||
                    _document$head2.removeChild(script)
                }
              })
            }
          }
        }
        function hmrApply (bundle /*: ParcelRequire */, asset /*:  HMRAsset */) {
          const modules = bundle.modules
          if (!modules) return
          if (asset.type === 'css') reloadCSS()
          else if (asset.type === 'js') {
            const deps = asset.depsByBundle[bundle.HMR_BUNDLE_ID]
            if (deps) {
              if (modules[asset.id]) {
                // Remove dependencies that are removed and will become orphaned.
                // This is necessary so that if the asset is added back again, the cache is gone, and we prevent a full page reload.
                const oldDeps = modules[asset.id][1]
                for (const dep in oldDeps) {
                  if (!deps[dep] || deps[dep] !== oldDeps[dep]) {
                    const id = oldDeps[dep]
                    const parents = getParents(module.bundle.root, id)
                    if (parents.length === 1) hmrDelete(module.bundle.root, id)
                  }
                }
              }
              if (supportsSourceURL)
              // Global eval. We would use `new Function` here but browser
              // support for source maps is better with eval.
              { (0, eval)(asset.output) }
              // $FlowFixMe
              const fn = global.parcelHotUpdate[asset.id]
              modules[asset.id] = [fn, deps]
            }
            // Always traverse to the parent bundle, even if we already replaced the asset in this bundle.
            // This is required in case modules are duplicated. We need to ensure all instances have the updated code.
            if (bundle.parent) hmrApply(bundle.parent, asset)
          }
        }
        function hmrDelete (bundle, id) {
          const modules = bundle.modules
          if (!modules) return
          if (modules[id]) {
            // Collect dependencies that will become orphaned when this module is deleted.
            const deps = modules[id][1]
            const orphans = []
            for (const dep in deps) {
              const parents = getParents(module.bundle.root, deps[dep])
              if (parents.length === 1) orphans.push(deps[dep])
            }
            // Delete the module. This must be done before deleting dependencies in case of circular dependencies.
            delete modules[id]
            delete bundle.cache[id]
            // Now delete the orphans.
            orphans.forEach(id => {
              hmrDelete(module.bundle.root, id)
            })
          } else if (bundle.parent) hmrDelete(bundle.parent, id)
        }
        function hmrAcceptCheck (
          bundle /*: ParcelRequire */,
          id /*: string */,
          depsByBundle /*: ?{ [string]: { [string]: string } } */
        ) {
          checkedAssets = {}
          if (hmrAcceptCheckOne(bundle, id, depsByBundle)) return true
          // Traverse parents breadth first. All possible ancestries must accept the HMR update, or we'll reload.
          const parents = getParents(module.bundle.root, id)
          let accepted = false
          while (parents.length > 0) {
            const v = parents.shift()
            const a = hmrAcceptCheckOne(v[0], v[1], null)
            if (a)
            // If this parent accepts, stop traversing upward, but still consider siblings.
            { accepted = true } else if (a !== null) {
              // Otherwise, queue the parents in the next level upward.
              const p = getParents(module.bundle.root, v[1])
              if (p.length === 0) {
                // If there are no parents, then we've reached an entry without accepting. Reload.
                accepted = false
                break
              }
              parents.push(...p)
            }
          }
          return accepted
        }
        function hmrAcceptCheckOne (
          bundle /*: ParcelRequire */,
          id /*: string */,
          depsByBundle /*: ?{ [string]: { [string]: string } } */
        ) {
          const modules = bundle.modules
          if (!modules) return
          if (depsByBundle && !depsByBundle[bundle.HMR_BUNDLE_ID]) {
            // If we reached the root bundle without finding where the asset should go,
            // there's nothing to do. Mark as "accepted" so we don't reload the page.
            if (!bundle.parent) {
              bundleNotFound = true
              return true
            }
            return hmrAcceptCheckOne(bundle.parent, id, depsByBundle)
          }
          if (checkedAssets[id]) return null
          checkedAssets[id] = true
          const cached = bundle.cache[id]
          if (!cached) return true
          assetsToDispose.push([bundle, id])
          if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
            assetsToAccept.push([bundle, id])
            return true
          }
          return false
        }
        function hmrDisposeQueue () {
          // Dispose all old assets.
          for (let i = 0; i < assetsToDispose.length; i++) {
            const id = assetsToDispose[i][1]
            if (!disposedAssets[id]) {
              hmrDispose(assetsToDispose[i][0], id)
              disposedAssets[id] = true
            }
          }
          assetsToDispose = []
        }
        function hmrDispose (bundle /*: ParcelRequire */, id /*: string */) {
          const cached = bundle.cache[id]
          bundle.hotData[id] = {}
          if (cached && cached.hot) cached.hot.data = bundle.hotData[id]
          if (cached && cached.hot && cached.hot._disposeCallbacks.length) {
            cached.hot._disposeCallbacks.forEach(function (cb) {
              cb(bundle.hotData[id])
            })
          }
          delete bundle.cache[id]
        }
        function hmrAccept (bundle /*: ParcelRequire */, id /*: string */) {
          // Execute the module.
          bundle(id)
          // Run the accept callbacks in the new version of the module.
          const cached = bundle.cache[id]
          if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
            const assetsToAlsoAccept = []
            cached.hot._acceptCallbacks.forEach(function (cb) {
              const additionalAssets = cb(function () {
                return getParents(module.bundle.root, id)
              })
              if (Array.isArray(additionalAssets) && additionalAssets.length) { assetsToAlsoAccept.push(...additionalAssets) }
            })
            if (assetsToAlsoAccept.length) {
              const handled = assetsToAlsoAccept.every(function (a) {
                return hmrAcceptCheck(a[0], a[1])
              })
              if (!handled) return fullReload()
              hmrDisposeQueue()
            }
          }
        }
      },
      {},
    ],
    gNc1f: [
      function (require, module, exports, __globalThis) {
        const _ui = require('./modules/ui.js')
        const _utils = require('./modules/utils.js')
        const _websocket = require('./services/websocket.js')
        const userButton = document.getElementById('set-listener-id-btn')
        let currentUser = '383187323963047936'
        let ws = null
        // Initialize
        function openWebsocket (userId) {
          ws = new (0, _websocket.RealtimeService)('wss://api.lanyard.rest/socket', userId, e => {
            if (e.d.spotify != null) (0, _ui.updateUI)(e.d.spotify)
            else (0, _ui.clearUI)()
            if (e.d.discord_user != null) {
              (0, _ui.updateUserStat)(
                e.d.discord_user.display_name ?? e.d.discord_user.username,
                e.d.listening_to_spotify
              )
            }
          })
        }
        userButton?.addEventListener('click', () => {
          const newId = prompt('Enter a Discord User ID', currentUser) || '383187323963047936'
          if (newId === currentUser) return
          if (newId && (0, _utils.isValid)(newId)) {
            currentUser = newId.trim();
            (0, _ui.setTrack)('')
          }
          ws?.disconnect()
          openWebsocket(currentUser)
        })
        openWebsocket(currentUser)
      },
      { './modules/ui': '8Ds2X', './modules/utils': 'gGE1i', './services/websocket': '86dbv' },
    ],
    '8Ds2X': [
      function (require, module, exports, __globalThis) {
        const parcelHelpers = require('@parcel/transformer-js/src/esmodule-helpers.js')
        parcelHelpers.defineInteropFlag(exports)
        parcelHelpers.export(exports, 'updateUI', () => updateUI)
        parcelHelpers.export(exports, 'clearUI', () => clearUI)
        parcelHelpers.export(exports, 'updateUserStat', () => updateUserStat)
        parcelHelpers.export(exports, 'setTrack', () => setTrack)
        const _canva = require('./canva.js')
        const _colorthief = require('./colorthief.js')
        const _utils = require('./utils.js')
        // UI Elements Cache
        const UI = {
          root: document.querySelector(':root'),
          status: document.getElementById('activity-status'),
          trackTitle: document.querySelector('.track__title'),
          trackArtist: document.querySelector('.track__artist'),
          userButton: document.getElementById('set-listener-id-btn'),
          cover: document.querySelector('.track__cover'),
          canvas: document.querySelector('canvas'),
        }
        let currentTrack = ''
        async function updateUI (spotifyData) {
          if (currentTrack === spotifyData.track_id) return
          currentTrack = spotifyData.track_id
          document.body.style.color = (
            await (0, _colorthief.getCoverColor)(spotifyData.album_art_url)
          ).text
          if (UI.trackTitle) UI.trackTitle.textContent = spotifyData.song
          if (UI.trackArtist) { UI.trackArtist.textContent = (0, _utils.formatArtists)(spotifyData.artist) }
          document.title = `${'Live Music Activity'} - ${spotifyData.song}`.trim()
          if (UI.cover) UI.cover.src = spotifyData.album_art_url
          UI.root?.style.setProperty(
            '--dominant-color',
            (await (0, _colorthief.getCoverColor)(spotifyData.album_art_url)).hex
          );
          (0, _canva.loadKawarp)(spotifyData.album_art_url)
        }
        function clearUI () {
          currentTrack = ''
          document.body.removeAttribute('style')
          if (UI.trackTitle) UI.trackTitle.textContent = ''
          if (UI.trackArtist) UI.trackArtist.textContent = ''
          document.title = 'Live Music Activity'
          if (UI.cover) UI.cover.src = ''
          UI.root?.style.removeProperty('--dominant-color');
          (0, _canva.unloadKawarp)()
        }
        function updateUserStat (name, listening) {
          if (UI.status) {
            UI.status.textContent = listening
              ? '\u2022 Listening to Spotify'
              : '\u2022 Offline/Not Listening'
          }
          if (UI.userButton && UI.userButton.textContent !== name) UI.userButton.textContent = name
        }
        function setTrack (trackId) {
          currentTrack = trackId
        }
      },
      {
        './canva': 'e98Je',
        './colorthief': 'jS7hl',
        './utils': 'gGE1i',
        '@parcel/transformer-js/src/esmodule-helpers.js': '7us2n',
      },
    ],
    e98Je: [
      function (require, module, exports, __globalThis) {
        const parcelHelpers = require('@parcel/transformer-js/src/esmodule-helpers.js')
        parcelHelpers.defineInteropFlag(exports)
        parcelHelpers.export(exports, 'loadKawarp', () => loadKawarp)
        parcelHelpers.export(exports, 'unloadKawarp', () => unloadKawarp)
        const _core = require('@kawarp/core')
        const _colorthief = require('./colorthief.js')
        const aside = document.querySelector('aside')
        let kawarp = null
        async function loadKawarp (src) {
          if (aside == null) return
          if (!document.querySelector('canvas') && kawarp == null) {
            const canvas = document.createElement('canvas')
            canvas.classList.add('track__background')
            kawarp = new (0, _core.Kawarp)(canvas, {
              saturation: 1.8,
              tintColor: (await (0, _colorthief.getCoverColor)(src)).rgb.map(x => x / 255),
              transitionDuration: 250,
              animationSpeed: 1.5,
            })
            aside.prepend(canvas)
            canvas.animate(
              [
                {
                  opacity: '0',
                },
                {
                  opacity: '1',
                },
              ],
              {
                duration: 250,
                direction: 'normal',
              }
            )
          }
          if (kawarp == null) return
          await kawarp.loadImage(src)
          kawarp.start()
        }
        function unloadKawarp () {
          const canvas = document.querySelector('canvas')
          if (kawarp == null || canvas == null) return
          canvas.animate(
            [
              {
                opacity: '1',
              },
              {
                opacity: '0',
              },
            ],
            {
              duration: 250,
              direction: 'normal',
            }
          )
          setTimeout(() => {
            kawarp?.stop()
            kawarp?.dispose()
            kawarp = null
            canvas.remove()
          }, 250)
        }
      },
      {
        '@kawarp/core': 'wL7j0',
        './colorthief': 'jS7hl',
        '@parcel/transformer-js/src/esmodule-helpers.js': '7us2n',
      },
    ],
    wL7j0: [
      function (require, module, exports, __globalThis) {
        /**
         * Kawarp - Fluid Animated Background Renderer
         *
         * Creates a fluid, animated background effect similar to Apple Music's album art visualization.
         * Uses WebGL with Kawase blur and domain warping techniques.
         *
         * Optimized architecture:
         * - Blur runs on small textures (128x128) only when image changes
         * - Smooth crossfade transitions between images
         * - Instant first frame without black buffer crossfade
         * - High-precision FBO tracking and resolution management
         * - Robust CORS and blob/imageBitmap loading
         */ const parcelHelpers = require('@parcel/transformer-js/src/esmodule-helpers.js')
        parcelHelpers.defineInteropFlag(exports)
        parcelHelpers.export(exports, 'Kawarp', () => Kawarp)
        const _defaultsJs = require('./defaults.js')
        const DEFAULT_VIDEO_OPTIONS = {
          sampleWidth: 128,
          sampleHeight: 72,
          downsampleFactor: 2,
          frameRate: 0,
          smoothing: 0,
        }
        // A media-time jump larger than this between frames is a seek, not playback.
        const VIDEO_SEEK_THRESHOLD_SECONDS = 0.25
        // Time constants after the last video frame before easing snaps and goes idle
        const VIDEO_SMOOTHING_SETTLE_RESPONSES = 8
        const boundedOption = (value, fallback, min, max) =>
          typeof value === 'number' && Number.isFinite(value)
            ? Math.min(max, Math.max(min, value))
            : fallback
        const textureSourceSize = source => {
          if ('naturalWidth' in source) return [source.naturalWidth, source.naturalHeight]
          if ('videoWidth' in source) return [source.videoWidth, source.videoHeight]
          if ('displayWidth' in source) return [source.displayWidth, source.displayHeight]
          return [source.width, source.height]
        }
        const VERTEX_SHADER = `
  attribute vec2 a_position;
  attribute vec2 a_texCoord;
  varying vec2 v_texCoord;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
    v_texCoord = a_texCoord;
  }
`
        const KAWASE_BLUR_SHADER = `
  precision highp float;
  uniform sampler2D u_texture;
  uniform vec2 u_resolution;
  uniform float u_offset;
  varying vec2 v_texCoord;

  void main() {
    highp vec2 texelSize = 1.0 / u_resolution;
    highp vec4 color = vec4(0.0);

    color += texture2D(u_texture, v_texCoord + vec2(-u_offset, -u_offset) * texelSize);
    color += texture2D(u_texture, v_texCoord + vec2(u_offset, -u_offset) * texelSize);
    color += texture2D(u_texture, v_texCoord + vec2(-u_offset, u_offset) * texelSize);
    color += texture2D(u_texture, v_texCoord + vec2(u_offset, u_offset) * texelSize);

    gl_FragColor = color * 0.25;
  }
`
        // Blend shader for crossfading between two textures
        const BLEND_SHADER = `
  precision highp float;
  uniform sampler2D u_texture1;
  uniform sampler2D u_texture2;
  uniform float u_blend;
  varying vec2 v_texCoord;

  void main() {
    vec4 color1 = texture2D(u_texture1, v_texCoord);
    vec4 color2 = texture2D(u_texture2, v_texCoord);
    gl_FragColor = mix(color1, color2, u_blend);
  }
`
        // Tint shader - applies color to dark areas before blur
        const TINT_SHADER = `
  precision highp float;
  uniform sampler2D u_texture;
  uniform vec3 u_tintColor;
  uniform float u_tintIntensity;
  varying vec2 v_texCoord;

  void main() {
    vec4 color = texture2D(u_texture, v_texCoord);
    float luma = dot(color.rgb, vec3(0.299, 0.587, 0.114));

    // darkMask: 1.0 for black, 0.0 for luma >= 0.5
    float darkMask = 1.0 - smoothstep(0.0, 0.5, luma);

    // Blend dark areas toward tint color
    color.rgb = mix(color.rgb, u_tintColor, darkMask * u_tintIntensity);

    gl_FragColor = color;
  }
`
        const DOMAIN_WARP_SHADER = `
  precision highp float;
  uniform sampler2D u_texture;
  uniform float u_time;
  uniform float u_intensity;
  varying vec2 v_texCoord;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = v_texCoord;
    float t = u_time * 0.05;

    vec2 center = uv - 0.5;
    float centerWeight = 1.0 - smoothstep(0.0, 0.7, length(center));

    // Large-scale movement (slow, big blobs)
    float n1 = snoise(uv * 0.35 + vec2(t, t * 0.7));
    float n2 = snoise(uv * 0.35 + vec2(-t * 0.8, t * 0.5) + vec2(50.0, 50.0));

    // Medium-scale detail (adds organic movement)
    float n3 = snoise(uv * 0.9 + vec2(t * 1.2, -t) + vec2(100.0, 0.0));
    float n4 = snoise(uv * 0.9 + vec2(-t, t * 1.1) + vec2(0.0, 100.0));

    // Combine two octaves
    vec2 warp = vec2(
      n1 * 0.65 + n3 * 0.35,
      n2 * 0.65 + n4 * 0.35
    ) * centerWeight;

    vec2 warpedUV = uv + warp * u_intensity;
    warpedUV = clamp(warpedUV, 0.0, 1.0);

    gl_FragColor = texture2D(u_texture, warpedUV);
  }
`
        const OUTPUT_SHADER = `
  precision highp float;
  uniform sampler2D u_texture;
  uniform float u_saturation;
  uniform float u_dithering;
  uniform float u_time;
  uniform float u_scale;
  uniform vec2 u_resolution;
  varying vec2 v_texCoord;

  highp float hash(highp vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }

  void main() {
    vec2 uv = (v_texCoord - 0.5) / u_scale + 0.5;
    uv = clamp(uv, 0.0, 1.0);

    vec4 color = texture2D(u_texture, uv);

    vec2 center = v_texCoord - 0.5;
    float vignette = 1.0 - dot(center, center) * 0.3;
    color.rgb *= vignette;

    float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
    color.rgb = mix(vec3(gray), color.rgb, u_saturation);

    highp vec2 pixelPos = floor(v_texCoord * u_resolution);
    highp float noise = hash(vec3(pixelPos, floor(u_time * 60.0)));
    color.rgb += (noise - 0.5) * u_dithering;

    gl_FragColor = color;
  }
`
        // Four bilinear taps average a 4x4 source footprint for reductions up to 4x
        const DOWNSAMPLE_SHADER = `
  precision highp float;
  uniform sampler2D u_texture;
  uniform vec2 u_texelSize;
  varying vec2 v_texCoord;

  void main() {
    vec2 offset = u_texelSize * 0.25;
    gl_FragColor = 0.25 * (
      texture2D(u_texture, v_texCoord + vec2(-offset.x, -offset.y)) +
      texture2D(u_texture, v_texCoord + vec2(offset.x, -offset.y)) +
      texture2D(u_texture, v_texCoord + vec2(-offset.x, offset.y)) +
      texture2D(u_texture, v_texCoord + vec2(offset.x, offset.y))
    );
  }
`
        // Moves at least one storage step toward the target, so half-float and 8-bit
        // history cannot stall short of it when the per-frame response is tiny
        const SMOOTHING_SHADER = `
  precision highp float;
  uniform sampler2D u_texture;
  uniform sampler2D u_history;
  uniform float u_response;
  uniform float u_minStep;
  varying vec2 v_texCoord;

  void main() {
    vec4 history = texture2D(u_history, v_texCoord);
    vec4 current = texture2D(u_texture, v_texCoord);
    vec4 blended = mix(history, current, u_response);
    vec4 remaining = current - history;
    vec4 minimal = history + sign(remaining) * min(abs(remaining), vec4(u_minStep));
    gl_FragColor = mix(
      minimal,
      blended,
      step(abs(minimal - history), abs(blended - history))
    );
  }
`
        class Kawarp {
          canvas
          gl
          halfFloatExt = null
          halfFloatLinearExt = null
          // Shader programs
          blurProgram
          blendProgram
          tintProgram
          warpProgram
          outputProgram
          // Buffers
          positionBuffer
          texCoordBuffer
          // Source texture (original image)
          sourceTexture
          // Small FBOs for blur (BLUR_SIZE x BLUR_SIZE)
          blurFBO1
          blurFBO2
          // Album FBOs for crossfade (BLUR_SIZE x BLUR_SIZE)
          currentAlbumFBO
          nextAlbumFBO
          // Full-res FBO for warp output
          warpFBO
          // Animation state
          animationId = null
          lastFrameTime = 0
          accumulatedTime = 0
          isPlaying = false
          disposed = false
          // Transition state
          isTransitioning = false
          transitionStartTime = 0
          _transitionDuration
          // Options
          _warpIntensity
          _blurPasses
          _animationSpeed
          _targetAnimationSpeed
          _saturation
          _tintColor
          _tintIntensity
          _dithering
          _scale
          hasImage = false
          // WebGL2 high-precision state (null/false on the default WebGL1 path)
          gl2
          halfFloatRenderTargets = false
          float32RenderTargets = false
          floatLinearFiltering = false
          _highPrecisionOutput = false
          highPrecisionInputRequested
          // Texture the blur reads from: the image source or the latest video frame
          activeSourceTexture
          imageSourceWidth = 0
          imageSourceHeight = 0
          videoFrameWidth = 0
          videoFrameHeight = 0
          // Video source state
          video = null
          // An in-flight image load is dropped only when a later loadVideo call has
          // since put a video frame on screen
          videoLoadCount = 0
          // videoLoadCount of the last video that put a frame on screen
          shownVideoLoad = 0
          videoOptions = {
            ...DEFAULT_VIDEO_OPTIONS,
          }

          videoCallbackId = null
          videoUploadTexture = null
          videoStages = []
          videoHistory = []
          videoHistoryIndex = 0
          hasVideoHistory = false
          // Latest downsampled frame the history is easing toward, null once settled
          videoSmoothingTarget = null
          videoSmoothingTargetAt = 0
          videoSmoothedAt = 0
          // Smallest change the history format can store; 0 for float32
          videoHistoryStep = 0
          // Ideal time of the last sample on the frameRate cadence
          videoSampleSlot = Number.NEGATIVE_INFINITY
          videoTargetsStale = true
          videoSourceWidth = 0
          videoSourceHeight = 0
          videoFrameTime = 0
          videoMediaTime = 0
          videoFrameShown = false
          videoFramePending = false
          retainedVideoFrame = null
          samplingPrograms = null
          sampleTargets = []
          sampleTargetsLayout = [0, 0, 0]
          pendingSampleSize = 0
          samplePixelBuffer = null
          pendingSample = null
          // Cached attribute locations
          attribs
          // Cached uniform locations
          uniforms
          constructor (canvas, options = {}) {
            this.canvas = canvas
            const contextAttributes = {
              alpha: true,
              antialias: false,
              depth: false,
              stencil: false,
              preserveDrawingBuffer: true,
              powerPreference: 'high-performance',
            }
            const gl2 =
              options.highPrecisionInput || options.highPrecisionOutput
                ? canvas.getContext('webgl2', contextAttributes)
                : null
            const gl = gl2 ?? canvas.getContext('webgl', contextAttributes)
            if (!gl) throw new Error('WebGL not supported')
            this.gl = gl
            this.gl2 = gl2
            this.highPrecisionInputRequested = !!gl2 && !!options.highPrecisionInput
            this.halfFloatExt = gl.getExtension('OES_texture_half_float')
            this.halfFloatLinearExt = gl.getExtension('OES_texture_half_float_linear')
            if (gl2) {
              this.float32RenderTargets = !!gl2.getExtension('EXT_color_buffer_float')
              this.halfFloatRenderTargets =
                this.float32RenderTargets || !!gl2.getExtension('EXT_color_buffer_half_float')
              this.floatLinearFiltering = !!gl2.getExtension('OES_texture_float_linear')
            }
            this._warpIntensity = options.warpIntensity ?? (0, _defaultsJs.DEFAULTS).warpIntensity
            this._blurPasses = options.blurPasses ?? (0, _defaultsJs.DEFAULTS).blurPasses
            this._animationSpeed = options.animationSpeed ?? 1.0
            this._targetAnimationSpeed = this._animationSpeed
            this._transitionDuration = options.transitionDuration ?? 1000
            this._saturation = options.saturation ?? (0, _defaultsJs.DEFAULTS).saturation
            this._tintColor = [...(options.tintColor ?? (0, _defaultsJs.DEFAULTS).tintColor)]
            this._tintIntensity = options.tintIntensity ?? (0, _defaultsJs.DEFAULTS).tintIntensity
            this._dithering = options.dithering ?? (0, _defaultsJs.DEFAULTS).dithering
            this._scale = options.scale ?? 1.0
            // Create shader programs
            this.blurProgram = this.createProgram(VERTEX_SHADER, KAWASE_BLUR_SHADER)
            this.blendProgram = this.createProgram(VERTEX_SHADER, BLEND_SHADER)
            this.tintProgram = this.createProgram(VERTEX_SHADER, TINT_SHADER)
            this.warpProgram = this.createProgram(VERTEX_SHADER, DOMAIN_WARP_SHADER)
            this.outputProgram = this.createProgram(VERTEX_SHADER, OUTPUT_SHADER)
            // Cache attribute locations (same for all programs since they use same vertex shader)
            this.attribs = {
              position: gl.getAttribLocation(this.blurProgram, 'a_position'),
              texCoord: gl.getAttribLocation(this.blurProgram, 'a_texCoord'),
            }
            // Cache uniform locations
            this.uniforms = {
              blur: {
                resolution: gl.getUniformLocation(this.blurProgram, 'u_resolution'),
                texture: gl.getUniformLocation(this.blurProgram, 'u_texture'),
                offset: gl.getUniformLocation(this.blurProgram, 'u_offset'),
              },
              blend: {
                texture1: gl.getUniformLocation(this.blendProgram, 'u_texture1'),
                texture2: gl.getUniformLocation(this.blendProgram, 'u_texture2'),
                blend: gl.getUniformLocation(this.blendProgram, 'u_blend'),
              },
              warp: {
                texture: gl.getUniformLocation(this.warpProgram, 'u_texture'),
                time: gl.getUniformLocation(this.warpProgram, 'u_time'),
                intensity: gl.getUniformLocation(this.warpProgram, 'u_intensity'),
              },
              tint: {
                texture: gl.getUniformLocation(this.tintProgram, 'u_texture'),
                tintColor: gl.getUniformLocation(this.tintProgram, 'u_tintColor'),
                tintIntensity: gl.getUniformLocation(this.tintProgram, 'u_tintIntensity'),
              },
              output: {
                texture: gl.getUniformLocation(this.outputProgram, 'u_texture'),
                saturation: gl.getUniformLocation(this.outputProgram, 'u_saturation'),
                dithering: gl.getUniformLocation(this.outputProgram, 'u_dithering'),
                time: gl.getUniformLocation(this.outputProgram, 'u_time'),
                scale: gl.getUniformLocation(this.outputProgram, 'u_scale'),
                resolution: gl.getUniformLocation(this.outputProgram, 'u_resolution'),
              },
            }
            // Create buffers
            this.positionBuffer = this.createBuffer(
              new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1])
            )
            this.texCoordBuffer = this.createBuffer(
              new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1])
            )
            // Create source texture
            this.sourceTexture = this.createTexture()
            this.activeSourceTexture = this.sourceTexture
            // Create small FBOs for blur operations (high precision to avoid banding)
            this.blurFBO1 = this.createFramebuffer(
              (0, _defaultsJs.BLUR_SIZE),
              (0, _defaultsJs.BLUR_SIZE),
              true
            )
            this.blurFBO2 = this.createFramebuffer(
              (0, _defaultsJs.BLUR_SIZE),
              (0, _defaultsJs.BLUR_SIZE),
              true
            )
            // Create album FBOs for crossfade (high precision to avoid banding)
            this.currentAlbumFBO = this.createFramebuffer(
              (0, _defaultsJs.BLUR_SIZE),
              (0, _defaultsJs.BLUR_SIZE),
              true
            )
            this.nextAlbumFBO = this.createFramebuffer(
              (0, _defaultsJs.BLUR_SIZE),
              (0, _defaultsJs.BLUR_SIZE),
              true
            )
            const initW = Math.max(1, canvas.width || 640)
            const initH = Math.max(1, canvas.height || 360)
            this.warpFBO = this.createFramebuffer(initW, initH, true)
            if (options.highPrecisionOutput) this.applyFloatDrawingBuffer()
          }

          /** Whether the drawing buffer is float16 (requested via highPrecisionOutput) */ get highPrecisionOutput () {
            return this._highPrecisionOutput
          }

          /** Whether smoothed video keeps float32 color history (requested via highPrecisionInput) */ get highPrecisionInput () {
            return this.highPrecisionInputRequested && this.float32RenderTargets
          }

          // Getters and setters
          get warpIntensity () {
            return this._warpIntensity
          }

          set warpIntensity (value) {
            this._warpIntensity = (0, _defaultsJs.LIMITS).warpIntensity(value)
          }

          get blurPasses () {
            return this._blurPasses
          }

          set blurPasses (value) {
            const newValue = (0, _defaultsJs.LIMITS).blurPasses(value)
            if (newValue !== this._blurPasses) {
              this._blurPasses = newValue
              // Re-blur with new pass count if we have an image
              if (this.hasImage) this.reblurCurrentImage()
            }
          }

          get animationSpeed () {
            return this._targetAnimationSpeed
          }

          set animationSpeed (value) {
            this._targetAnimationSpeed = Math.max(0, Math.min(16, value))
          }

          get transitionDuration () {
            return this._transitionDuration
          }

          set transitionDuration (value) {
            this._transitionDuration = Math.max(0, Math.min(5000, value))
          }

          get saturation () {
            return this._saturation
          }

          set saturation (value) {
            this._saturation = (0, _defaultsJs.LIMITS).saturation(value)
          }

          get tintColor () {
            return this._tintColor
          }

          set tintColor (value) {
            const newValue = (0, _defaultsJs.LIMITS).tintColor(value)
            const changed = newValue.some((v, i) => v !== this._tintColor[i])
            if (changed) {
              this._tintColor = newValue
              if (this.hasImage) this.reblurCurrentImage()
            }
          }

          get tintIntensity () {
            return this._tintIntensity
          }

          set tintIntensity (value) {
            const newValue = (0, _defaultsJs.LIMITS).tintIntensity(value)
            if (newValue !== this._tintIntensity) {
              this._tintIntensity = newValue
              if (this.hasImage) this.reblurCurrentImage()
            }
          }

          get dithering () {
            return this._dithering
          }

          set dithering (value) {
            this._dithering = (0, _defaultsJs.LIMITS).dithering(value)
          }

          get scale () {
            return this._scale
          }

          set scale (value) {
            this._scale = Math.max(0.01, Math.min(4, value))
          }

          setOptions (options) {
            if (options.warpIntensity !== undefined) this.warpIntensity = options.warpIntensity
            if (options.blurPasses !== undefined) this.blurPasses = options.blurPasses
            if (options.animationSpeed !== undefined) this.animationSpeed = options.animationSpeed
            if (options.transitionDuration !== undefined) { this.transitionDuration = options.transitionDuration }
            if (options.saturation !== undefined) this.saturation = options.saturation
            if (options.tintColor !== undefined) this.tintColor = options.tintColor
            if (options.tintIntensity !== undefined) this.tintIntensity = options.tintIntensity
            if (options.dithering !== undefined) this.dithering = options.dithering
            if (options.scale !== undefined) this.scale = options.scale
          }

          getOptions () {
            return {
              warpIntensity: this._warpIntensity,
              blurPasses: this._blurPasses,
              animationSpeed: this._targetAnimationSpeed,
              transitionDuration: this._transitionDuration,
              saturation: this._saturation,
              tintColor: this._tintColor,
              tintIntensity: this._tintIntensity,
              dithering: this._dithering,
              scale: this._scale,
            }
          }

          // Image loading methods
          async loadImage (src) {
            if (!src) return
            const videoLoadsAtStart = this.videoLoadCount
            let bitmap = null
            try {
              const res = await fetch(src, {
                mode: 'cors',
              })
              if (res.ok) {
                const blob = await res.blob()
                bitmap = await createImageBitmap(blob)
              }
            } catch {
              // ignore fetch failure and proceed to image fallback
            }
            if (!bitmap) {
              bitmap = await new Promise((resolve, reject) => {
                const img = new Image()
                img.crossOrigin = 'anonymous'
                img.onload = () => resolve(img)
                img.onerror = () => reject(new Error(`Failed to load image: ${src}`))
                img.src = src
              })
            }
            if (this.disposed || this.shownVideoLoad > videoLoadsAtStart) {
              if ('close' in bitmap) bitmap.close()
              return
            }
            const posterForVideo = !!this.video && this.videoLoadCount !== videoLoadsAtStart
            const gl = this.gl
            gl.bindTexture(gl.TEXTURE_2D, this.sourceTexture)
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0)
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
            [this.imageSourceWidth, this.imageSourceHeight] = textureSourceSize(bitmap)
            if ('close' in bitmap && typeof bitmap.close === 'function') bitmap.close()
            this.processNewImage(this.sourceTexture, posterForVideo)
          }

          loadImageElement (source) {
            this.showImageElement(source, false)
          }

          showImageElement (source, posterForVideo) {
            this.gl.bindTexture(this.gl.TEXTURE_2D, this.sourceTexture)
            this.gl.texImage2D(
              this.gl.TEXTURE_2D,
              0,
              this.gl.RGBA,
              this.gl.RGBA,
              this.gl.UNSIGNED_BYTE,
              source
            );
            [this.imageSourceWidth, this.imageSourceHeight] = textureSourceSize(source)
            this.processNewImage(this.sourceTexture, posterForVideo)
          }

          loadImageData (data, width, height) {
            this.gl.bindTexture(this.gl.TEXTURE_2D, this.sourceTexture)
            this.gl.texImage2D(
              this.gl.TEXTURE_2D,
              0,
              this.gl.RGBA,
              width,
              height,
              0,
              this.gl.RGBA,
              this.gl.UNSIGNED_BYTE,
              data instanceof Uint8ClampedArray ? new Uint8Array(data.buffer) : data
            )
            this.imageSourceWidth = width
            this.imageSourceHeight = height
            this.processNewImage()
          }

          loadFromImageData (imageData) {
            this.loadImageData(imageData.data, imageData.width, imageData.height)
          }

          async loadBlob (blob) {
            const videoLoadsAtStart = this.videoLoadCount
            const bitmap = await createImageBitmap(blob)
            if (this.disposed || this.shownVideoLoad > videoLoadsAtStart) {
              bitmap.close()
              return
            }
            const posterForVideo = !!this.video && this.videoLoadCount !== videoLoadsAtStart
            this.showImageElement(bitmap, posterForVideo)
            bitmap.close()
          }

          loadBase64 (base64) {
            const src = base64.startsWith('data:') ? base64 : `data:image/png;base64,${base64}`
            return this.loadImage(src)
          }

          async loadArrayBuffer (buffer, mimeType = 'image/png') {
            const blob = new Blob([buffer], {
              type: mimeType,
            })
            return this.loadBlob(blob)
          }

          loadGradient (colors, angle = 135) {
            const size = 512
            const canvas = document.createElement('canvas')
            canvas.width = size
            canvas.height = size
            const ctx = canvas.getContext('2d')
            if (!ctx) return
            const angleRad = (angle * Math.PI) / 180
            const x1 = size / 2 - Math.cos(angleRad) * size
            const y1 = size / 2 - Math.sin(angleRad) * size
            const x2 = size / 2 + Math.cos(angleRad) * size
            const y2 = size / 2 + Math.sin(angleRad) * size
            const gradient = ctx.createLinearGradient(x1, y1, x2, y2)
            colors.forEach((color, i) => {
              gradient.addColorStop(i / (colors.length - 1), color)
            })
            ctx.fillStyle = gradient
            ctx.fillRect(0, 0, size, size)
            this.loadImageElement(canvas)
          }

          /**
           * Use a playing video as the source. Each decoded frame is imported on the
           * GPU, downsampled in stages, optionally smoothed over time, and blurred in
           * place. The first frame crossfades from the current image (instantly on a
           * stopped instance). Video renders
           * upright; images keep their historical flipped orientation.
           *
           * Calling again with the same element only updates the options. A stopped
           * instance skips frames from a playing video and draws single frames from a
           * paused one, so seeking while paused stays visible.
           */ loadVideo (video, options = {}) {
            if (this.disposed) return
            if (typeof video.requestVideoFrameCallback !== 'function') { throw new Error('Video sources require requestVideoFrameCallback') }
            const isNewVideo = this.video !== video
            if (isNewVideo) {
              this.videoLoadCount++
              this.unloadVideo()
              this.video = video
              this.videoFrameShown = false
              this.hasVideoHistory = false
              this.videoSampleSlot = Number.NEGATIVE_INFINITY
            }
            const nextOptions = {
              sampleWidth: Math.round(
                boundedOption(options.sampleWidth, DEFAULT_VIDEO_OPTIONS.sampleWidth, 1, 1024)
              ),
              sampleHeight: Math.round(
                boundedOption(options.sampleHeight, DEFAULT_VIDEO_OPTIONS.sampleHeight, 1, 1024)
              ),
              downsampleFactor: boundedOption(
                options.downsampleFactor,
                DEFAULT_VIDEO_OPTIONS.downsampleFactor,
                1.25,
                4
              ),
              frameRate: boundedOption(options.frameRate, DEFAULT_VIDEO_OPTIONS.frameRate, 0, 240),
              smoothing: boundedOption(
                options.smoothing,
                DEFAULT_VIDEO_OPTIONS.smoothing,
                0,
                10000
              ),
              onError: options.onError,
            }
            const previousOptions = this.videoOptions
            if (
              isNewVideo ||
              nextOptions.sampleWidth !== previousOptions.sampleWidth ||
              nextOptions.sampleHeight !== previousOptions.sampleHeight ||
              nextOptions.downsampleFactor !== previousOptions.downsampleFactor ||
              nextOptions.smoothing > 0 !== previousOptions.smoothing > 0
            ) { this.videoTargetsStale = true }
            this.videoOptions = nextOptions
            this.requestVideoFrame()
            if (
              video.readyState >= video.HAVE_CURRENT_DATA &&
              (isNewVideo || (video.paused && this.videoTargetsStale))
            ) { this.processVideoFrame(performance.now(), video.currentTime) }
          }

          /**
           * Stop following the video. The last frame stays on screen until the next
           * image or video is loaded.
           */ unloadVideo () {
            const video = this.video
            if (!video) return
            if (this.videoCallbackId !== null) {
              video.cancelVideoFrameCallback(this.videoCallbackId)
              this.videoCallbackId = null
            }
            video.removeEventListener('pause', this.resumeVideoCallbacks)
            this.video = null
            this.videoFramePending = false
            this.releaseVideoTargets()
            if (this.videoUploadTexture) {
              this.gl.deleteTexture(this.videoUploadTexture)
              this.videoUploadTexture = null
            }
          }

          /**
           * Read a small RGBA8 thumbnail (size x size, bottom row of the rendered
           * orientation first) of the current source, e.g. to measure brightness. WebGL2 reads asynchronously
           * through a pixel buffer and fence; WebGL1 reads synchronously.
           * Resolves to null when there is no source or the instance is disposed.
           */ sampleSource (size = 32) {
            if (this.disposed || !this.hasImage) return Promise.resolve(null)
            const edge = Math.round(boundedOption(size, 32, 1, (0, _defaultsJs.BLUR_SIZE)))
            if (this.pendingSample) {
              return this.pendingSampleSize === edge
                ? this.pendingSample
                : this.pendingSample.then(() => this.sampleSource(edge))
            }
            const gl = this.gl
            const [sourceWidth, sourceHeight] =
              this.activeSourceTexture === this.sourceTexture
                ? [this.imageSourceWidth, this.imageSourceHeight]
                : [this.videoFrameWidth, this.videoFrameHeight]
            this.prepareSampleTargets(sourceWidth, sourceHeight, edge)
            let sampledTexture = this.activeSourceTexture
            for (const stage of this.sampleTargets) {
              this.drawDownsample(sampledTexture, stage)
              sampledTexture = stage.texture
            }
            const pixels = new Uint8Array(edge * edge * 4)
            const gl2 = this.gl2
            if (!gl2) {
              gl.readPixels(0, 0, edge, edge, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
              return Promise.resolve(pixels)
            }
            this.samplePixelBuffer ??= gl2.createBuffer()
            gl2.bindBuffer(gl2.PIXEL_PACK_BUFFER, this.samplePixelBuffer)
            gl2.bufferData(gl2.PIXEL_PACK_BUFFER, pixels.byteLength, gl2.STREAM_READ)
            gl2.readPixels(0, 0, edge, edge, gl2.RGBA, gl2.UNSIGNED_BYTE, 0)
            gl2.bindBuffer(gl2.PIXEL_PACK_BUFFER, null)
            const fence = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0)
            if (!fence) return Promise.resolve(null)
            gl2.flush()
            // Timers keep polling in background tabs, where animation frames stop
            const sample = new Promise(resolve => {
              const poll = () => {
                if (this.disposed) {
                  gl2.deleteSync(fence)
                  resolve(null)
                  return
                }
                const status = gl2.clientWaitSync(fence, 0, 0)
                if (status === gl2.TIMEOUT_EXPIRED) {
                  setTimeout(poll, 4)
                  return
                }
                gl2.deleteSync(fence)
                if (status === gl2.WAIT_FAILED) {
                  resolve(null)
                  return
                }
                gl2.bindBuffer(gl2.PIXEL_PACK_BUFFER, this.samplePixelBuffer)
                gl2.getBufferSubData(gl2.PIXEL_PACK_BUFFER, 0, pixels)
                gl2.bindBuffer(gl2.PIXEL_PACK_BUFFER, null)
                resolve(pixels)
              }
              setTimeout(poll, 0)
            }).finally(() => {
              this.pendingSample = null
            })
            this.pendingSample = sample
            this.pendingSampleSize = edge
            return sample
          }

          /**
           * Halving stages from the source down to size x size. A single 4-tap
           * reduction from full-resolution artwork would skip most texels and alias.
           */ prepareSampleTargets (sourceWidth, sourceHeight, edge) {
            const [cachedWidth, cachedHeight, cachedEdge] = this.sampleTargetsLayout
            if (sourceWidth === cachedWidth && sourceHeight === cachedHeight && edge === cachedEdge) { return }
            for (const target of this.sampleTargets) this.deleteFramebuffer(target)
            this.sampleTargets = []
            let width = sourceWidth
            let height = sourceHeight
            while (width > edge * 2 || height > edge * 2) {
              width = Math.max(edge, Math.ceil(width / 2))
              height = Math.max(edge, Math.ceil(height / 2))
              this.sampleTargets.push(this.createByteFramebuffer(width, height))
            }
            this.sampleTargets.push(this.createByteFramebuffer(edge, edge))
            this.sampleTargetsLayout = [sourceWidth, sourceHeight, edge]
          }

          createByteFramebuffer (width, height) {
            return this.gl2
              ? this.createSizedFramebuffer(width, height, this.gl2.RGBA8)
              : this.createFramebuffer(width, height)
          }

          requestVideoFrame () {
            if (!this.video || this.videoCallbackId !== null) return
            this.videoCallbackId = this.video.requestVideoFrameCallback(this.handleVideoFrame)
          }

          handleVideoFrame = (now, metadata) => {
            this.videoCallbackId = null
            const video = this.video
            if (!video || this.disposed) return
            // Stay idle until start(), but wake on pause so a paused seek still redraws
            if (!this.isPlaying && !video.paused) {
              this.videoFramePending = true
              video.addEventListener('pause', this.resumeVideoCallbacks, {
                once: true,
              })
              return
            }
            this.requestVideoFrame()
            const { frameRate } = this.videoOptions
            if (frameRate > 0 && !video.paused) {
              const interval = 1000 / frameRate
              // Slack keeps jittery frame timing from halving the rate
              if (now < this.videoSampleSlot + interval * 0.75) return
            }
            this.processVideoFrame(now, metadata.mediaTime)
          }

          resumeVideoCallbacks = () => {
            this.requestVideoFrame()
          }

          processVideoFrame (now, mediaTime) {
            const video = this.video
            if (
              !video ||
              video.readyState < video.HAVE_CURRENT_DATA ||
              video.videoWidth === 0 ||
              video.videoHeight === 0
            ) { return }
            const gl = this.gl
            const elapsedMs = now - this.videoFrameTime
            try {
              this.prepareVideoTargets(video.videoWidth, video.videoHeight)
              gl.activeTexture(gl.TEXTURE0)
              gl.bindTexture(gl.TEXTURE_2D, this.videoUploadTexture)
              gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
              gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video)
            } catch (error) {
              const { onError } = this.videoOptions
              this.unloadVideo()
              onError?.(error)
              return
            } finally {
              gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
            }
            let frameTexture = this.videoUploadTexture
            for (const stage of this.videoStages) {
              this.drawDownsample(frameTexture, stage)
              frameTexture = stage.texture
            }
            const { smoothing } = this.videoOptions
            let easedByRenderLoop = false
            if (smoothing > 0) {
              const expectedMediaAdvance = (elapsedMs / 1000) * video.playbackRate
              const seeked =
                Math.abs(mediaTime - this.videoMediaTime - expectedMediaAdvance) >
                VIDEO_SEEK_THRESHOLD_SECONDS
              const snap =
                !this.hasVideoHistory ||
                !this.videoFrameShown ||
                !this.isPlaying ||
                video.paused ||
                seeked
              if (snap) {
                frameTexture = this.drawSmoothing(frameTexture, 1)
                this.videoSmoothingTarget = null
              } else {
                if (!this.videoSmoothingTarget) this.videoSmoothedAt = now
                this.videoSmoothingTarget = frameTexture
                this.videoSmoothingTargetAt = now
                easedByRenderLoop = true
              }
              this.hasVideoHistory = true
            } else this.hasVideoHistory = false
            const { frameRate } = this.videoOptions
            if (frameRate > 0) {
              const interval = 1000 / frameRate
              // Advance on a fixed cadence; restart it after falling behind
              this.videoSampleSlot =
                now - this.videoSampleSlot > interval * 2 ? now : this.videoSampleSlot + interval
            }
            this.videoFrameTime = now
            this.videoMediaTime = mediaTime
            this.videoFrameWidth = this.videoOptions.sampleWidth
            this.videoFrameHeight = this.videoOptions.sampleHeight
            if (!easedByRenderLoop) this.showVideoFrame(frameTexture)
          }

          // Easing per animation frame keeps a low frame rate source from stepping
          advanceVideoSmoothing (timestamp) {
            const target = this.videoSmoothingTarget
            if (!target) return
            const { smoothing } = this.videoOptions
            const settled =
              timestamp - this.videoSmoothingTargetAt >=
              smoothing * VIDEO_SMOOTHING_SETTLE_RESPONSES
            const elapsedMs = Math.max(0, timestamp - this.videoSmoothedAt)
            this.videoSmoothedAt = timestamp
            const response = settled ? 1 : 1 - Math.exp(-elapsedMs / smoothing)
            this.activeSourceTexture = this.drawSmoothing(target, response)
            this.releaseRetainedVideoFrame()
            this.blurSourceInto(this.nextAlbumFBO)
            if (settled) this.videoSmoothingTarget = null
          }

          showVideoFrame (texture) {
            if (this.videoFrameShown) {
              this.activeSourceTexture = texture
              this.releaseRetainedVideoFrame()
              this.blurSourceInto(this.nextAlbumFBO)
            } else {
              this.videoFrameShown = true
              this.shownVideoLoad = this.videoLoadCount
              this.processNewImage(texture)
              // A stopped instance cannot animate the crossfade, so show the frame outright
              if (!this.isPlaying) this.isTransitioning = false
            }
            if (!this.isPlaying) this.render(this.accumulatedTime)
          }

          prepareVideoTargets (videoWidth, videoHeight) {
            if (
              !this.videoTargetsStale &&
              videoWidth === this.videoSourceWidth &&
              videoHeight === this.videoSourceHeight
            ) { return }
            this.releaseVideoTargets()
            this.videoUploadTexture ??= this.createTexture()
            const { sampleWidth, sampleHeight, downsampleFactor, smoothing } = this.videoOptions
            let width = videoWidth
            let height = videoHeight
            while (
              width > sampleWidth * downsampleFactor ||
              height > sampleHeight * downsampleFactor
            ) {
              const nextWidth = Math.max(sampleWidth, Math.ceil(width / downsampleFactor))
              const nextHeight = Math.max(sampleHeight, Math.ceil(height / downsampleFactor))
              // Rounding up can stop shrinking tiny stages; the final stage covers the rest
              if (nextWidth === width && nextHeight === height) break
              width = nextWidth
              height = nextHeight
              this.videoStages.push(this.createFramebuffer(width, height, true))
            }
            this.videoStages.push(this.createFramebuffer(sampleWidth, sampleHeight, true))
            if (smoothing > 0) {
              const float32History = this.highPrecisionInputRequested && this.float32RenderTargets
              for (let i = 0; i < 2; i++) {
                this.videoHistory.push(
                  this.gl2 && float32History
                    ? this.createSizedFramebuffer(sampleWidth, sampleHeight, this.gl2.RGBA32F)
                    : this.createFramebuffer(sampleWidth, sampleHeight, true)
                )
              }
              const halfFloatHistory = this.gl2
                ? this.halfFloatRenderTargets
                : !!(this.halfFloatExt && this.halfFloatLinearExt)
              this.videoHistoryStep = float32History
                ? this.float32RenderTargets
                  ? 0
                  : 1 / 255
                : halfFloatHistory
                  ? 1 / 1024
                  : 1 / 255
            }
            this.hasVideoHistory = false
            this.videoSourceWidth = videoWidth
            this.videoSourceHeight = videoHeight
            this.videoTargetsStale = false
          }

          /**
           * Free video render targets. The one the blur currently reads from is
           * retained so re-blurring keeps working until another source replaces it.
           */ releaseVideoTargets () {
            for (const target of [...this.videoStages, ...this.videoHistory]) {
              if (target.texture === this.activeSourceTexture) {
                this.releaseRetainedVideoFrame()
                this.retainedVideoFrame = target
              } else this.deleteFramebuffer(target)
            }
            this.videoStages = []
            this.videoHistory = []
            this.videoSmoothingTarget = null
            this.videoTargetsStale = true
          }

          releaseRetainedVideoFrame () {
            if (
              !this.retainedVideoFrame ||
              this.retainedVideoFrame.texture === this.activeSourceTexture
            ) { return }
            this.deleteFramebuffer(this.retainedVideoFrame)
            this.retainedVideoFrame = null
          }

          getSamplingPrograms () {
            if (this.samplingPrograms) return this.samplingPrograms
            const gl = this.gl
            const downsample = this.createProgram(VERTEX_SHADER, DOWNSAMPLE_SHADER)
            const smoothing = this.createProgram(VERTEX_SHADER, SMOOTHING_SHADER)
            this.samplingPrograms = {
              downsample,
              smoothing,
              downsampleUniforms: {
                texture: gl.getUniformLocation(downsample, 'u_texture'),
                texelSize: gl.getUniformLocation(downsample, 'u_texelSize'),
              },
              smoothingUniforms: {
                texture: gl.getUniformLocation(smoothing, 'u_texture'),
                history: gl.getUniformLocation(smoothing, 'u_history'),
                response: gl.getUniformLocation(smoothing, 'u_response'),
                minStep: gl.getUniformLocation(smoothing, 'u_minStep'),
              },
            }
            return this.samplingPrograms
          }

          drawDownsample (source, target) {
            const gl = this.gl
            const programs = this.getSamplingPrograms()
            gl.useProgram(programs.downsample)
            this.setupAttributes()
            gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer)
            gl.viewport(0, 0, target.width, target.height)
            gl.activeTexture(gl.TEXTURE0)
            gl.bindTexture(gl.TEXTURE_2D, source)
            gl.uniform1i(programs.downsampleUniforms.texture, 0)
            gl.uniform2f(
              programs.downsampleUniforms.texelSize,
              1 / target.width,
              1 / target.height
            )
            gl.drawArrays(gl.TRIANGLES, 0, 6)
          }

          drawSmoothing (source, response) {
            const gl = this.gl
            const programs = this.getSamplingPrograms()
            const history = this.videoHistory[this.videoHistoryIndex]
            this.videoHistoryIndex = 1 - this.videoHistoryIndex
            const target = this.videoHistory[this.videoHistoryIndex]
            if (!history || !target) return source
            gl.useProgram(programs.smoothing)
            this.setupAttributes()
            gl.bindFramebuffer(gl.FRAMEBUFFER, target.framebuffer)
            gl.viewport(0, 0, target.width, target.height)
            gl.activeTexture(gl.TEXTURE1)
            gl.bindTexture(gl.TEXTURE_2D, history.texture)
            gl.uniform1i(programs.smoothingUniforms.history, 1)
            gl.activeTexture(gl.TEXTURE0)
            gl.bindTexture(gl.TEXTURE_2D, source)
            gl.uniform1i(programs.smoothingUniforms.texture, 0)
            gl.uniform1f(programs.smoothingUniforms.response, response)
            gl.uniform1f(programs.smoothingUniforms.minStep, this.videoHistoryStep)
            gl.drawArrays(gl.TRIANGLES, 0, 6)
            return target.texture
          }

          /**
           * Process a new image: blur it and start transition
           * This is the key optimization - blur only runs here, not every frame!
           */ processNewImage (texture = this.sourceTexture, keepVideo = false) {
            if (texture === this.sourceTexture && !keepVideo) this.unloadVideo()
            this.activeSourceTexture = texture
            this.releaseRetainedVideoFrame()
            if (!this.hasImage) {
              this.blurSourceInto(this.nextAlbumFBO)
              this.blurSourceInto(this.currentAlbumFBO)
              this.hasImage = true
              this.isTransitioning = false
              return
            }
            const previousAlbumFBO = this.currentAlbumFBO
            this.currentAlbumFBO = this.nextAlbumFBO
            this.nextAlbumFBO = previousAlbumFBO
            this.blurSourceInto(this.nextAlbumFBO)
            this.isTransitioning = true
            this.transitionStartTime = performance.now()
          }

          /**
           * Re-blur the current image (used when blurPasses changes)
           * Updates nextAlbumFBO in place without starting a transition
           */ reblurCurrentImage () {
            this.blurSourceInto(this.nextAlbumFBO)
          }

          /**
           * Blur the source texture into the target FBO (with tint applied before blur)
           */ blurSourceInto (targetFBO) {
            const gl = this.gl
            // Step 1: Apply tint to source texture → blurFBO1
            gl.useProgram(this.tintProgram)
            this.setupAttributes()
            gl.bindFramebuffer(gl.FRAMEBUFFER, this.blurFBO1.framebuffer)
            gl.viewport(0, 0, (0, _defaultsJs.BLUR_SIZE), (0, _defaultsJs.BLUR_SIZE))
            gl.activeTexture(gl.TEXTURE0)
            gl.bindTexture(gl.TEXTURE_2D, this.activeSourceTexture)
            gl.uniform1i(this.uniforms.tint.texture, 0)
            gl.uniform3fv(this.uniforms.tint.tintColor, this._tintColor)
            gl.uniform1f(this.uniforms.tint.tintIntensity, this._tintIntensity)
            gl.drawArrays(gl.TRIANGLES, 0, 6)
            // Step 2: Kawase blur passes on the tinted texture
            gl.useProgram(this.blurProgram)
            this.setupAttributes()
            gl.uniform2f(
              this.uniforms.blur.resolution,
              (0, _defaultsJs.BLUR_SIZE),
              (0, _defaultsJs.BLUR_SIZE)
            )
            gl.uniform1i(this.uniforms.blur.texture, 0)
            let readFBO = this.blurFBO1
            let writeFBO = this.blurFBO2
            for (let i = 0; i < this._blurPasses; i++) {
              gl.bindFramebuffer(gl.FRAMEBUFFER, writeFBO.framebuffer)
              gl.viewport(0, 0, (0, _defaultsJs.BLUR_SIZE), (0, _defaultsJs.BLUR_SIZE))
              gl.bindTexture(gl.TEXTURE_2D, readFBO.texture)
              gl.uniform1f(this.uniforms.blur.offset, i + 0.5)
              gl.drawArrays(gl.TRIANGLES, 0, 6)
              const swap = readFBO
              readFBO = writeFBO
              writeFBO = swap
            }
            // Step 3: Copy final blur result to target FBO
            gl.bindFramebuffer(gl.FRAMEBUFFER, targetFBO.framebuffer)
            gl.viewport(0, 0, (0, _defaultsJs.BLUR_SIZE), (0, _defaultsJs.BLUR_SIZE))
            gl.bindTexture(gl.TEXTURE_2D, readFBO.texture)
            gl.uniform1f(this.uniforms.blur.offset, 0.0)
            gl.drawArrays(gl.TRIANGLES, 0, 6)
          }

          resize () {
            const width = Math.max(1, this.canvas.width)
            const height = Math.max(1, this.canvas.height)
            if (this.warpFBO.width !== width || this.warpFBO.height !== height) {
              if (this.warpFBO) this.deleteFramebuffer(this.warpFBO)
              this.warpFBO = this.createFramebuffer(width, height, true)
            }
          }

          start () {
            if (this.disposed || this.isPlaying) return
            this.isPlaying = true
            this.lastFrameTime = performance.now()
            if (this.video) {
              this.video.removeEventListener('pause', this.resumeVideoCallbacks)
              this.requestVideoFrame()
              if (this.videoFramePending) {
                this.videoFramePending = false
                this.processVideoFrame(this.lastFrameTime, this.video.currentTime)
              }
            }
            this.animationId = requestAnimationFrame(this.renderLoop)
          }

          stop () {
            this.isPlaying = false
            if (this.animationId !== null) {
              cancelAnimationFrame(this.animationId)
              this.animationId = null
            }
          }

          renderFrame (time) {
            const now = performance.now()
            if (time !== undefined) this.render(time, now)
            else {
              const dt = (now - this.lastFrameTime) / 1000
              this.lastFrameTime = now
              this._animationSpeed += (this._targetAnimationSpeed - this._animationSpeed) * 0.05
              this.accumulatedTime += dt * this._animationSpeed
              this.render(this.accumulatedTime, now)
            }
          }

          dispose () {
            if (this.disposed) return
            this.disposed = true
            this.stop()
            this.unloadVideo()
            const gl = this.gl
            if (this.retainedVideoFrame) this.deleteFramebuffer(this.retainedVideoFrame)
            for (const target of this.sampleTargets) this.deleteFramebuffer(target)
            if (this.samplingPrograms) {
              gl.deleteProgram(this.samplingPrograms.downsample)
              gl.deleteProgram(this.samplingPrograms.smoothing)
            }
            this.gl2?.deleteBuffer(this.samplePixelBuffer)
            gl.deleteProgram(this.blurProgram)
            gl.deleteProgram(this.blendProgram)
            gl.deleteProgram(this.tintProgram)
            gl.deleteProgram(this.warpProgram)
            gl.deleteProgram(this.outputProgram)
            gl.deleteBuffer(this.positionBuffer)
            gl.deleteBuffer(this.texCoordBuffer)
            gl.deleteTexture(this.sourceTexture)
            this.deleteFramebuffer(this.blurFBO1)
            this.deleteFramebuffer(this.blurFBO2)
            this.deleteFramebuffer(this.currentAlbumFBO)
            this.deleteFramebuffer(this.nextAlbumFBO)
            this.deleteFramebuffer(this.warpFBO)
          }

          renderLoop = timestamp => {
            if (!this.isPlaying) return
            const dt = (timestamp - this.lastFrameTime) / 1000
            this.lastFrameTime = timestamp
            this._animationSpeed += (this._targetAnimationSpeed - this._animationSpeed) * 0.05
            this.accumulatedTime += dt * this._animationSpeed
            this.render(this.accumulatedTime, timestamp)
            this.animationId = requestAnimationFrame(this.renderLoop)
          }

          /**
           * Main render loop - very efficient!
           * Just: blend album FBOs → domain warp → output
           */ render (time, timestamp = performance.now()) {
            if (this.disposed || !this.hasImage) return
            this.advanceVideoSmoothing(timestamp)
            const gl = this.gl
            const width = Math.max(1, this.canvas.width)
            const height = Math.max(1, this.canvas.height)
            if (this.warpFBO.width !== width || this.warpFBO.height !== height) {
              this.deleteFramebuffer(this.warpFBO)
              this.warpFBO = this.createFramebuffer(width, height, true)
            }
            // Calculate transition blend factor
            let blendFactor = 1.0
            if (this.isTransitioning) {
              // A source can arrive after this frame's timestamp (video frame callbacks
              // run before animation frames); a zero duration must not divide into NaN
              const elapsed = Math.max(0, timestamp - this.transitionStartTime)
              blendFactor =
                this._transitionDuration > 0
                  ? Math.min(1.0, elapsed / this._transitionDuration)
                  : 1.0
              if (blendFactor >= 1.0) this.isTransitioning = false
            }
            let currentTexture
            if (this.isTransitioning && blendFactor < 1.0) {
              gl.useProgram(this.blendProgram)
              this.setupAttributes()
              gl.bindFramebuffer(gl.FRAMEBUFFER, this.blurFBO1.framebuffer)
              gl.viewport(0, 0, (0, _defaultsJs.BLUR_SIZE), (0, _defaultsJs.BLUR_SIZE))
              gl.activeTexture(gl.TEXTURE0)
              gl.bindTexture(gl.TEXTURE_2D, this.currentAlbumFBO.texture)
              gl.uniform1i(this.uniforms.blend.texture1, 0)
              gl.activeTexture(gl.TEXTURE1)
              gl.bindTexture(gl.TEXTURE_2D, this.nextAlbumFBO.texture)
              gl.uniform1i(this.uniforms.blend.texture2, 1)
              const easedBlend = 0.5 - 0.5 * Math.cos(blendFactor * Math.PI)
              gl.uniform1f(this.uniforms.blend.blend, easedBlend)
              gl.drawArrays(gl.TRIANGLES, 0, 6)
              currentTexture = this.blurFBO1.texture
            } else currentTexture = this.nextAlbumFBO.texture
            // Warp upscales the blended result to full resolution
            gl.useProgram(this.warpProgram)
            this.setupAttributes()
            gl.bindFramebuffer(gl.FRAMEBUFFER, this.warpFBO.framebuffer)
            gl.viewport(0, 0, width, height)
            gl.activeTexture(gl.TEXTURE0)
            gl.bindTexture(gl.TEXTURE_2D, currentTexture)
            gl.uniform1i(this.uniforms.warp.texture, 0)
            gl.uniform1f(this.uniforms.warp.time, time)
            gl.uniform1f(this.uniforms.warp.intensity, this._warpIntensity)
            gl.drawArrays(gl.TRIANGLES, 0, 6)
            // Output with saturation and dithering
            gl.useProgram(this.outputProgram)
            this.setupAttributes()
            gl.bindFramebuffer(gl.FRAMEBUFFER, null)
            gl.viewport(0, 0, width, height)
            gl.bindTexture(gl.TEXTURE_2D, this.warpFBO.texture)
            gl.uniform1i(this.uniforms.output.texture, 0)
            gl.uniform1f(this.uniforms.output.saturation, this._saturation)
            gl.uniform1f(this.uniforms.output.dithering, this._dithering)
            gl.uniform1f(this.uniforms.output.time, time)
            gl.uniform1f(this.uniforms.output.scale, this._scale)
            gl.uniform2f(this.uniforms.output.resolution, width, height)
            gl.drawArrays(gl.TRIANGLES, 0, 6)
          }

          setupAttributes () {
            const gl = this.gl
            gl.bindBuffer(gl.ARRAY_BUFFER, this.positionBuffer)
            gl.enableVertexAttribArray(this.attribs.position)
            gl.vertexAttribPointer(this.attribs.position, 2, gl.FLOAT, false, 0, 0)
            gl.bindBuffer(gl.ARRAY_BUFFER, this.texCoordBuffer)
            gl.enableVertexAttribArray(this.attribs.texCoord)
            gl.vertexAttribPointer(this.attribs.texCoord, 2, gl.FLOAT, false, 0, 0)
          }

          createShader (type, source) {
            const gl = this.gl
            const shader = gl.createShader(type)
            if (!shader) throw new Error('Failed to create shader')
            gl.shaderSource(
              shader,
              this.gl2 && type === gl.FRAGMENT_SHADER
                ? `precision highp sampler2D;\n${source}`
                : source
            )
            gl.compileShader(shader)
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
              const error = gl.getShaderInfoLog(shader)
              gl.deleteShader(shader)
              throw new Error(`Shader compile error: ${error}`)
            }
            return shader
          }

          createProgram (vertexSource, fragmentSource) {
            const gl = this.gl
            const vertexShader = this.createShader(gl.VERTEX_SHADER, vertexSource)
            const fragmentShader = this.createShader(gl.FRAGMENT_SHADER, fragmentSource)
            const program = gl.createProgram()
            if (!program) throw new Error('Failed to create program')
            gl.attachShader(program, vertexShader)
            gl.attachShader(program, fragmentShader)
            gl.linkProgram(program)
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
              const error = gl.getProgramInfoLog(program)
              gl.deleteProgram(program)
              throw new Error(`Program link error: ${error}`)
            }
            gl.deleteShader(vertexShader)
            gl.deleteShader(fragmentShader)
            return program
          }

          createBuffer (data) {
            const gl = this.gl
            const buffer = gl.createBuffer()
            if (!buffer) throw new Error('Failed to create buffer')
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
            gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
            return buffer
          }

          createTexture () {
            const gl = this.gl
            const texture = gl.createTexture()
            if (!texture) throw new Error('Failed to create texture')
            gl.bindTexture(gl.TEXTURE_2D, texture)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
            return texture
          }

          createFramebuffer (width, height, useHighPrecision = false) {
            if (this.gl2) {
              return this.createSizedFramebuffer(
                width,
                height,
                useHighPrecision && this.halfFloatRenderTargets ? this.gl2.RGBA16F : this.gl2.RGBA8
              )
            }
            const gl = this.gl
            const texture = this.createTexture()
            const canUseHalfFloat =
              useHighPrecision && this.halfFloatExt && this.halfFloatLinearExt
            const type = canUseHalfFloat ? this.halfFloatExt.HALF_FLOAT_OES : gl.UNSIGNED_BYTE
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, type, null)
            const framebuffer = gl.createFramebuffer()
            if (!framebuffer) throw new Error('Failed to create framebuffer')
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
            gl.framebufferTexture2D(
              gl.FRAMEBUFFER,
              gl.COLOR_ATTACHMENT0,
              gl.TEXTURE_2D,
              texture,
              0
            )
            return {
              framebuffer,
              texture,
              width,
              height,
            }
          }

          /**
           * WebGL2 render target with an explicit internal format. Float formats fall
           * back to RGBA8 when the driver reports them incomplete.
           */ createSizedFramebuffer (width, height, internalFormat) {
            const gl = this.gl2
            const texture = this.createTexture()
            const pixelType =
              internalFormat === gl.RGBA32F
                ? gl.FLOAT
                : internalFormat === gl.RGBA16F
                  ? gl.HALF_FLOAT
                  : gl.UNSIGNED_BYTE
            if (internalFormat === gl.RGBA32F && !this.floatLinearFiltering) {
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
            }
            gl.texImage2D(
              gl.TEXTURE_2D,
              0,
              internalFormat,
              width,
              height,
              0,
              gl.RGBA,
              pixelType,
              null
            )
            const framebuffer = gl.createFramebuffer()
            if (!framebuffer) throw new Error('Failed to create framebuffer')
            gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer)
            gl.framebufferTexture2D(
              gl.FRAMEBUFFER,
              gl.COLOR_ATTACHMENT0,
              gl.TEXTURE_2D,
              texture,
              0
            )
            if (
              internalFormat !== gl.RGBA8 &&
              gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE
            ) {
              if (internalFormat === gl.RGBA32F) this.float32RenderTargets = false
              else this.halfFloatRenderTargets = false
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
              gl.texImage2D(
                gl.TEXTURE_2D,
                0,
                gl.RGBA8,
                width,
                height,
                0,
                gl.RGBA,
                gl.UNSIGNED_BYTE,
                null
              )
            }
            return {
              framebuffer,
              texture,
              width,
              height,
            }
          }

          applyFloatDrawingBuffer () {
            const gl = this.gl2
            if (!gl?.drawingBufferStorage || !this.halfFloatRenderTargets) return
            gl.drawingBufferStorage(
              gl.RGBA16F,
              Math.max(1, this.canvas.width),
              Math.max(1, this.canvas.height)
            )
            this._highPrecisionOutput = gl.drawingBufferFormat === gl.RGBA16F
          }

          deleteFramebuffer (fbo) {
            this.gl.deleteFramebuffer(fbo.framebuffer)
            this.gl.deleteTexture(fbo.texture)
          }
        }
        exports.default = Kawarp
      },
      { './defaults.js': '3rIBc', '@parcel/transformer-js/src/esmodule-helpers.js': '7us2n' },
    ],
    '3rIBc': [
      function (require, module, exports, __globalThis) {
        // Size for blur operations (small = fast)
        const parcelHelpers = require('@parcel/transformer-js/src/esmodule-helpers.js')
        parcelHelpers.defineInteropFlag(exports)
        parcelHelpers.export(exports, 'BLUR_SIZE', () => BLUR_SIZE)
        parcelHelpers.export(exports, 'DEFAULTS', () => DEFAULTS)
        parcelHelpers.export(exports, 'LIMITS', () => LIMITS)
        const BLUR_SIZE = 128
        const DEFAULTS = Object.freeze({
          warpIntensity: 1.0,
          blurPasses: 8,
          saturation: 1.5,
          tintColor: Object.freeze([0.157, 0.157, 0.235]),
          tintIntensity: 0.15,
          dithering: 0.008,
        })
        const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
        const LIMITS = {
          warpIntensity: value => clamp(value, 0, 1),
          blurPasses: value => clamp(Math.floor(value), 0, 40),
          saturation: value => clamp(value, 0, 3),
          tintColor: value => [clamp(value[0], 0, 1), clamp(value[1], 0, 1), clamp(value[2], 0, 1)],
          tintIntensity: value => clamp(value, 0, 1),
          dithering: value => clamp(value, 0, 0.1),
        }
      },
      { '@parcel/transformer-js/src/esmodule-helpers.js': '7us2n' },
    ],
    '7us2n': [
      function (require, module, exports, __globalThis) {
        exports.interopDefault = function (a) {
          return a && a.__esModule
            ? a
            : {
                default: a,
              }
        }
        exports.defineInteropFlag = function (a) {
          Object.defineProperty(a, '__esModule', {
            value: true,
          })
        }
        exports.exportAll = function (source, dest) {
          Object.keys(source).forEach(function (key) {
            if (
              key === 'default' ||
              key === '__esModule' ||
              Object.prototype.hasOwnProperty.call(dest, key)
            ) { return }
            Object.defineProperty(dest, key, {
              enumerable: true,
              get: function () {
                return source[key]
              },
            })
          })
          return dest
        }
        exports.export = function (dest, destName, get) {
          Object.defineProperty(dest, destName, {
            enumerable: true,
            get,
          })
        }
      },
      {},
    ],
    jS7hl: [
      function (require, module, exports, __globalThis) {
        const parcelHelpers = require('@parcel/transformer-js/src/esmodule-helpers.js')
        parcelHelpers.defineInteropFlag(exports)
        parcelHelpers.export(exports, 'getCoverColor', () => getCoverColor)
        const _colorthief = require('colorthief')
        function getCoverColor (img) {
          return new Promise(resolve => {
            const colorSampler = new Image()
            colorSampler.crossOrigin = 'Anonymous'
            colorSampler.addEventListener('load', () => {
              const color = (0, _colorthief.getColorSync)(colorSampler)
              if (color == null) {
                resolve({
                  hex: '#000',
                  rgb: [0, 0, 0],
                  text: '#fff',
                })
                return
              }
              resolve({
                hex: color.hex(),
                rgb: color.array(),
                text: color.textColor,
              })
            })
            colorSampler.addEventListener('error', () => {
              resolve({
                hex: '#000',
                rgb: [0, 0, 0],
                text: '#fff',
              })
            })
            colorSampler.src = img
          })
        }
      },
      { colorthief: '4c5sW', '@parcel/transformer-js/src/esmodule-helpers.js': '7us2n' },
    ],
    '4c5sW': [
      function (require, module, exports, __globalThis) {
        const parcelHelpers = require('@parcel/transformer-js/src/esmodule-helpers.js')
        parcelHelpers.defineInteropFlag(exports)
        parcelHelpers.export(exports, 'configure', () => configure)
        parcelHelpers.export(exports, 'createColor', () => createColor)
        parcelHelpers.export(exports, 'getColor', () => getColor)
        parcelHelpers.export(exports, 'getColorSync', () => getColorSync)
        parcelHelpers.export(exports, 'getPalette', () => getPalette)
        parcelHelpers.export(exports, 'getPaletteProgressive', () => getPaletteProgressive)
        parcelHelpers.export(exports, 'getPaletteSync', () => getPaletteSync)
        parcelHelpers.export(exports, 'getSwatches', () => getSwatches)
        parcelHelpers.export(exports, 'getSwatchesSync', () => getSwatchesSync)
        parcelHelpers.export(exports, 'observe', () => observe)
        const __defProp = Object.defineProperty
        const __getOwnPropNames = Object.getOwnPropertyNames
        const __esm = (fn, res) =>
          function __init () {
            return (fn && (res = (0, fn[__getOwnPropNames(fn)[0]])((fn = 0))), res)
          }
        const __export = (target, all) => {
          for (const name in all) {
            __defProp(target, name, {
              get: all[name],
              enumerable: true,
            })
          }
        }
        // src/loaders/canvas-utils.ts
        function supportsP3Canvas () {
          if (p3Support !== void 0) return p3Support
          try {
            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d', {
              colorSpace: 'display-p3',
            })
            p3Support = !!ctx && ctx.getContextAttributes?.().colorSpace === 'display-p3'
          } catch {
            p3Support = false
          }
          return p3Support
        }
        function wantsWide (gamut) {
          return gamut === 'display-p3' || gamut === 'auto'
        }
        function effectiveColorSpace (gamut) {
          return wantsWide(gamut) && supportsP3Canvas() ? 'display-p3' : 'srgb'
        }
        function getImageDataChecked (ctx, width, height, colorSpace) {
          try {
            return colorSpace === 'display-p3'
              ? ctx.getImageData(0, 0, width, height, {
                colorSpace: 'display-p3',
              })
              : ctx.getImageData(0, 0, width, height)
          } catch (e) {
            if (e instanceof DOMException && e.name === 'SecurityError') {
              const err = new Error(
                'Image is tainted by cross-origin data. Add crossorigin="anonymous" to the <img> tag and ensure the server sends appropriate CORS headers.'
              )
              err.cause = e
              throw err
            }
            throw e
          }
        }
        function readViaCanvas (width, height, gamut, draw) {
          const colorSpace = effectiveColorSpace(gamut)
          const canvas = document.createElement('canvas')
          canvas.width = width
          canvas.height = height
          const ctx =
            colorSpace === 'display-p3'
              ? canvas.getContext('2d', {
                colorSpace: 'display-p3',
              })
              : canvas.getContext('2d')
          draw(ctx)
          const imageData = getImageDataChecked(ctx, width, height, colorSpace)
          return {
            data: imageData.data,
            width,
            height,
            colorSpace,
          }
        }
        function readFromContext (ctx, width, height, gamut) {
          const colorSpace = effectiveColorSpace(gamut)
          const imageData = getImageDataChecked(ctx, width, height, colorSpace)
          return {
            data: imageData.data,
            width,
            height,
            colorSpace,
          }
        }
        var p3Support
        const init_canvas_utils = __esm({
          'src/loaders/canvas-utils.ts' () {
            'use strict'
          },
        })
        // src/loaders/browser.ts
        const browser_exports = {}
        __export(browser_exports, {
          BrowserPixelLoader: () => BrowserPixelLoader,
        })
        var BrowserPixelLoader
        const init_browser = __esm({
          'src/loaders/browser.ts' () {
            'use strict'
            init_canvas_utils()
            BrowserPixelLoader = class {
              async load (source, _signal, gamut = 'srgb') {
                if (typeof HTMLImageElement !== 'undefined' && source instanceof HTMLImageElement) { return this.loadFromImage(source, gamut) }
                if (typeof HTMLCanvasElement !== 'undefined' && source instanceof HTMLCanvasElement) { return this.loadFromCanvas(source, gamut) }
                if (typeof ImageData !== 'undefined' && source instanceof ImageData) {
                  return {
                    data: source.data,
                    width: source.width,
                    height: source.height,
                    // ImageData carries its own color space — honor it.
                    colorSpace: source.colorSpace ?? 'srgb',
                  }
                }
                if (typeof HTMLVideoElement !== 'undefined' && source instanceof HTMLVideoElement) { return this.loadFromVideo(source, gamut) }
                if (typeof ImageBitmap !== 'undefined' && source instanceof ImageBitmap) { return this.loadFromImageBitmap(source, gamut) }
                if (typeof OffscreenCanvas !== 'undefined' && source instanceof OffscreenCanvas) { return this.loadFromOffscreenCanvas(source, gamut) }
                throw new Error(
                  'Unsupported source type. Expected HTMLImageElement, HTMLCanvasElement, HTMLVideoElement, ImageData, ImageBitmap, or OffscreenCanvas.'
                )
              }

              loadFromImage (img, gamut) {
                if (!img.complete) {
                  throw new Error(
                    'Image has not finished loading. Wait for the "load" event before calling getColor/getPalette.'
                  )
                }
                if (!img.naturalWidth) { throw new Error('Image has no dimensions. It may not have loaded successfully.') }
                return readViaCanvas(img.naturalWidth, img.naturalHeight, gamut, ctx =>
                  ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight)
                )
              }

              loadFromCanvas (canvas, gamut) {
                const ctx = canvas.getContext('2d')
                return readFromContext(ctx, canvas.width, canvas.height, gamut)
              }

              loadFromVideo (video, gamut) {
                if (video.readyState < 2) {
                  throw new Error(
                    'Video is not ready. Wait for the "loadeddata" or "canplay" event before calling getColor/getPalette.'
                  )
                }
                const width = video.videoWidth
                const height = video.videoHeight
                if (!width || !height) { throw new Error('Video has no dimensions. It may not have loaded successfully.') }
                return readViaCanvas(width, height, gamut, ctx =>
                  ctx.drawImage(video, 0, 0, width, height)
                )
              }

              loadFromOffscreenCanvas (canvas, gamut) {
                const ctx = canvas.getContext('2d')
                if (!ctx) throw new Error('Could not get 2D context from OffscreenCanvas.')
                return readFromContext(ctx, canvas.width, canvas.height, gamut)
              }

              loadFromImageBitmap (bitmap, gamut) {
                return readViaCanvas(bitmap.width, bitmap.height, gamut, ctx =>
                  ctx.drawImage(bitmap, 0, 0)
                )
              }
            }
          },
        })
        // src/loaders/node.ts
        const node_exports = {}
        __export(node_exports, {
          NodePixelLoader: () => NodePixelLoader,
          createNodeLoader: () => createNodeLoader,
        })
        async function defaultSharpDecoder (input) {
          let sharpFn
          try {
            const mod = await require('e9fbc69a32b740d')
            sharpFn = mod.default ?? mod
          } catch {
            throw new Error(
              'sharp is required for Node.js image loading. Install it with: npm install sharp'
            )
          }
          const image = sharpFn(input).ensureAlpha()
          const { width, height } = await image.metadata()
          if (!width || !height) throw new Error('Could not determine image dimensions.')
          const { data } = await image.raw().toBuffer({
            resolveWithObject: true,
          })
          return {
            data: new Uint8Array(data.buffer, data.byteOffset, data.byteLength),
            width,
            height,
          }
        }
        function createNodeLoader (options) {
          return new NodePixelLoader(options)
        }
        var NodePixelLoader
        const init_node = __esm({
          'src/loaders/node.ts' () {
            'use strict'
            NodePixelLoader = class {
              constructor (options) {
                this.decoder = options?.decoder ?? defaultSharpDecoder
              }

              // NOTE: `gamut` is accepted for API parity but Node output is sRGB for now.
              // Wide-gamut (P3) decoding via sharp's ICC pipeline is planned for a
              // follow-up; until then Node always returns sRGB pixels.
              async load (source, _signal, _gamut = 'srgb') {
                const result = await this.decoder(source)
                return {
                  data: result.data,
                  width: result.width,
                  height: result.height,
                  colorSpace: 'srgb',
                }
              }
            }
          },
        })
        // src/color-space.ts
        function srgbToLinear (c) {
          const s = c / 255
          return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
        }
        function linearToSrgb (c) {
          const s = c <= 31308e-7 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055
          return Math.round(Math.max(0, Math.min(255, s * 255)))
        }
        function mat3Mul (a, b) {
          const out = [
            [0, 0, 0],
            [0, 0, 0],
            [0, 0, 0],
          ]
          for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) { out[i][j] = a[i][0] * b[0][j] + a[i][1] * b[1][j] + a[i][2] * b[2][j] }
          }
          return out
        }
        function mat3Inv (m) {
          const [a, b, c] = m[0]
          const [d, e, f] = m[1]
          const [g, h, i] = m[2]
          const A = e * i - f * h
          const B = -(d * i - f * g)
          const C = d * h - e * g
          const det = a * A + b * B + c * C
          const invDet = 1 / det
          return [
            [A * invDet, (c * h - b * i) * invDet, (b * f - c * e) * invDet],
            [B * invDet, (a * i - c * g) * invDet, (c * d - a * f) * invDet],
            [C * invDet, (b * g - a * h) * invDet, (a * e - b * d) * invDet],
          ]
        }
        function mat3Apply (m, x, y, z) {
          return [
            m[0][0] * x + m[0][1] * y + m[0][2] * z,
            m[1][0] * x + m[1][1] * y + m[1][2] * z,
            m[2][0] * x + m[2][1] * y + m[2][2] * z,
          ]
        }
        const XYZ_TO_LMS = [
          [0.8189330101, 0.3618667424, -0.1288597137],
          [0.0329845436, 0.9293118715, 0.0361456387],
          [0.0482003018, 0.2643662691, 0.633851707],
        ]
        const LINEAR_P3_TO_XYZ = [
          [0.4865709486, 0.2656676932, 0.1982172852],
          [0.2289745641, 0.6917385218, 0.0792869141],
          [0, 0.0451133819, 1.0439443689],
        ]
        const LINEAR_SRGB_TO_XYZ = [
          [0.4123907993, 0.3575843394, 0.1804807884],
          [0.2126390059, 0.7151686788, 0.0721923154],
          [0.0193308187, 0.1191947798, 0.9505321522],
        ]
        const LINEAR_P3_TO_LMS = mat3Mul(XYZ_TO_LMS, LINEAR_P3_TO_XYZ)
        const LMS_TO_LINEAR_P3 = mat3Inv(LINEAR_P3_TO_LMS)
        const XYZ_TO_LINEAR_SRGB = mat3Inv(LINEAR_SRGB_TO_XYZ)
        const LINEAR_P3_TO_LINEAR_SRGB = mat3Mul(XYZ_TO_LINEAR_SRGB, LINEAR_P3_TO_XYZ)
        const LINEAR_SRGB_TO_LINEAR_P3 = mat3Inv(LINEAR_P3_TO_LINEAR_SRGB)
        const SRGB_LUMA = [0.2126, 0.7152, 0.0722]
        function lmsToOklch (l3, m3, s3) {
          const L = 0.2104542553 * l3 + 0.793617785 * m3 - 0.0040720468 * s3
          const a = 1.9779984951 * l3 - 2.428592205 * m3 + 0.4505937099 * s3
          const bLab = 0.0259040371 * l3 + 0.7827717662 * m3 - 0.808675766 * s3
          const C = Math.sqrt(a * a + bLab * bLab)
          let H = Math.atan2(bLab, a) * (180 / Math.PI)
          if (H < 0) H += 360
          return {
            l: L,
            c: C,
            h: H,
          }
        }
        function p3ToOklch (r, g, b) {
          const [l_, m_, s_] = mat3Apply(
            LINEAR_P3_TO_LMS,
            srgbToLinear(r),
            srgbToLinear(g),
            srgbToLinear(b)
          )
          return lmsToOklch(Math.cbrt(l_), Math.cbrt(m_), Math.cbrt(s_))
        }
        function rgbToOklch (r, g, b, gamut = 'srgb') {
          if (gamut === 'display-p3') return p3ToOklch(r, g, b)
          const lr = srgbToLinear(r)
          const lg = srgbToLinear(g)
          const lb = srgbToLinear(b)
          const l_ = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb
          const m_ = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb
          const s_ = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb
          const l3 = Math.cbrt(l_)
          const m3 = Math.cbrt(m_)
          const s3 = Math.cbrt(s_)
          const L = 0.2104542553 * l3 + 0.793617785 * m3 - 0.0040720468 * s3
          const a = 1.9779984951 * l3 - 2.428592205 * m3 + 0.4505937099 * s3
          const bLab = 0.0259040371 * l3 + 0.7827717662 * m3 - 0.808675766 * s3
          const C = Math.sqrt(a * a + bLab * bLab)
          let H = Math.atan2(bLab, a) * (180 / Math.PI)
          if (H < 0) H += 360
          return {
            l: L,
            c: C,
            h: H,
          }
        }
        function oklchToLms (l, c, h) {
          const hRad = h * (Math.PI / 180)
          const a = c * Math.cos(hRad)
          const bLab = c * Math.sin(hRad)
          const l3 = l + 0.3963377774 * a + 0.2158037573 * bLab
          const m3 = l - 0.1055613458 * a - 0.0638541728 * bLab
          const s3 = l - 0.0894841775 * a - 1.291485548 * bLab
          return [l3 * l3 * l3, m3 * m3 * m3, s3 * s3 * s3]
        }
        function oklchToP3 (l, c, h) {
          const [l_, m_, s_] = oklchToLms(l, c, h)
          const [lr, lg, lb] = mat3Apply(LMS_TO_LINEAR_P3, l_, m_, s_)
          return [linearToSrgb(lr), linearToSrgb(lg), linearToSrgb(lb)]
        }
        function oklchToRgb (l, c, h, gamut = 'srgb') {
          if (gamut === 'display-p3') return oklchToP3(l, c, h)
          const hRad = h * (Math.PI / 180)
          const a = c * Math.cos(hRad)
          const bLab = c * Math.sin(hRad)
          const l3 = l + 0.3963377774 * a + 0.2158037573 * bLab
          const m3 = l - 0.1055613458 * a - 0.0638541728 * bLab
          const s3 = l - 0.0894841775 * a - 1.291485548 * bLab
          const l_ = l3 * l3 * l3
          const m_ = m3 * m3 * m3
          const s_ = s3 * s3 * s3
          const lr = 4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_
          const lg = -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_
          const lb = -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_
          return [linearToSrgb(lr), linearToSrgb(lg), linearToSrgb(lb)]
        }
        function pixelsRgbToOklchScaled (pixels, gamut = 'srgb') {
          const out = new Array(pixels.length)
          for (let i = 0; i < pixels.length; i++) {
            const [r, g, b] = pixels[i]
            const { l, c, h } = rgbToOklch(r, g, b, gamut)
            out[i] = [
              Math.round(l * 255),
              Math.round((c / 0.4) * 255),
              Math.round((h / 360) * 255),
            ]
          }
          return out
        }
        function paletteOklchScaledToRgb (colors, gamut = 'srgb') {
          return colors.map(({ color: [ls, cs, hs], population }) => {
            const l = ls / 255
            const c = (cs / 255) * 0.4
            const h = (hs / 255) * 360
            return {
              color: oklchToRgb(l, c, h, gamut),
              population,
            }
          })
        }
        function p3ToSrgb (r, g, b) {
          const [lr, lg, lb] = mat3Apply(
            LINEAR_P3_TO_LINEAR_SRGB,
            srgbToLinear(r),
            srgbToLinear(g),
            srgbToLinear(b)
          )
          return [linearToSrgb(lr), linearToSrgb(lg), linearToSrgb(lb)]
        }
        function srgbToP3 (r, g, b) {
          const [lr, lg, lb] = mat3Apply(
            LINEAR_SRGB_TO_LINEAR_P3,
            srgbToLinear(r),
            srgbToLinear(g),
            srgbToLinear(b)
          )
          return [linearToSrgb(lr), linearToSrgb(lg), linearToSrgb(lb)]
        }
        const GAMUT_EPS = 1e-3
        function isOutOfSrgbGamut (r, g, b) {
          const [lr, lg, lb] = mat3Apply(
            LINEAR_P3_TO_LINEAR_SRGB,
            srgbToLinear(r),
            srgbToLinear(g),
            srgbToLinear(b)
          )
          return (
            lr < -GAMUT_EPS ||
            lr > 1 + GAMUT_EPS ||
            lg < -GAMUT_EPS ||
            lg > 1 + GAMUT_EPS ||
            lb < -GAMUT_EPS ||
            lb > 1 + GAMUT_EPS
          )
        }
        function relativeLuminance (r, g, b, gamut = 'srgb') {
          const lr = srgbToLinear(r)
          const lg = srgbToLinear(g)
          const lb = srgbToLinear(b)
          const [wr, wg, wb] = gamut === 'display-p3' ? LINEAR_P3_TO_XYZ[1] : SRGB_LUMA
          return wr * lr + wg * lg + wb * lb
        }
        // src/color.ts
        function rgbToHsl (r, g, b) {
          const r1 = r / 255
          const g1 = g / 255
          const b1 = b / 255
          const max = Math.max(r1, g1, b1)
          const min = Math.min(r1, g1, b1)
          const l = (max + min) / 2
          let h = 0
          let s = 0
          if (max !== min) {
            const d = max - min
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
            if (max === r1) h = ((g1 - b1) / d + (g1 < b1 ? 6 : 0)) / 6
            else if (max === g1) h = ((b1 - r1) / d + 2) / 6
            else h = ((r1 - g1) / d + 4) / 6
          }
          return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            l: Math.round(l * 100),
          }
        }
        function contrastRatio (l1, l2) {
          const lighter = Math.max(l1, l2)
          const darker = Math.min(l1, l2)
          return (lighter + 0.05) / (darker + 0.05)
        }
        const ColorImpl = class {
          constructor (r, g, b, population, proportion, gamut = 'srgb') {
            this._r = r
            this._g = g
            this._b = b
            this.gamut = gamut
            this.population = population
            this.proportion = proportion
          }

          /** Channels gamut-mapped to sRGB (identity when already sRGB). */ get srgb () {
            if (!this._srgb) {
              this._srgb =
                this.gamut === 'display-p3'
                  ? p3ToSrgb(this._r, this._g, this._b)
                  : [this._r, this._g, this._b]
            }
            return this._srgb
          }

          rgb (gamut = 'srgb') {
            if (gamut === this.gamut) {
              return {
                r: this._r,
                g: this._g,
                b: this._b,
              }
            }
            const [r, g, b] =
              gamut === 'display-p3' ? srgbToP3(this._r, this._g, this._b) : this.srgb
            return {
              r,
              g,
              b,
            }
          }

          hex () {
            const [r, g, b] = this.srgb
            const toHex = n => n.toString(16).padStart(2, '0')
            return `#${toHex(r)}${toHex(g)}${toHex(b)}`
          }

          hsl () {
            if (!this._hsl) {
              const [r, g, b] = this.srgb
              this._hsl = rgbToHsl(r, g, b)
            }
            return this._hsl
          }

          oklch () {
            if (!this._oklch) this._oklch = rgbToOklch(this._r, this._g, this._b, this.gamut)
            return this._oklch
          }

          css (format) {
            if (format === void 0) {
              if (this.gamut === 'display-p3') {
                const f = n => +(n / 255).toFixed(4)
                return `color(display-p3 ${f(this._r)} ${f(this._g)} ${f(this._b)})`
              }
              format = 'rgb'
            }
            switch (format) {
              case 'hsl': {
                const { h, s, l } = this.hsl()
                return `hsl(${h}, ${s}%, ${l}%)`
              }
              case 'oklch': {
                const { l, c, h } = this.oklch()
                return `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`
              }
              case 'rgb':
              default: {
                const [r, g, b] = this.srgb
                return `rgb(${r}, ${g}, ${b})`
              }
            }
          }

          array () {
            return [...this.srgb]
          }

          toString () {
            return this.hex()
          }

          get textColor () {
            return this.isDark ? '#ffffff' : '#000000'
          }

          get luminance () {
            if (this._luminance === void 0) { this._luminance = relativeLuminance(this._r, this._g, this._b, this.gamut) }
            return this._luminance
          }

          get isDark () {
            return this.luminance <= 0.179
          }

          get isLight () {
            return !this.isDark
          }

          get contrast () {
            if (!this._contrast) {
              const lum = this.luminance
              const white = contrastRatio(lum, 1)
              const black = contrastRatio(lum, 0)
              const foreground = this.isDark
                ? createColor(255, 255, 255, 0, 0)
                : createColor(0, 0, 0, 0, 0)
              this._contrast = {
                white: Math.round(white * 100) / 100,
                black: Math.round(black * 100) / 100,
                foreground,
              }
            }
            return this._contrast
          }
        }
        function createColor (r, g, b, population, proportion = 0, gamut = 'srgb') {
          return new ColorImpl(r, g, b, population, proportion, gamut)
        }
        // src/region.ts
        function checkFraction (value, name) {
          if (typeof value !== 'number' || !Number.isFinite(value)) {
            throw new Error(
              `region.${name} must be a finite number between 0 and 1 (received ${String(value)})`
            )
          }
          if (value < 0 || value > 1) {
            throw new Error(
              `region.${name} must be between 0 and 1 (received ${value}). Region coordinates are fractions of the image size, not pixels.`
            )
          }
          return value
        }
        function validateRegion (region) {
          if (region === null || typeof region !== 'object') {
            throw new Error(
              'region must be an object of the form { x, y, width, height } with values between 0 and 1'
            )
          }
          const x = checkFraction(region.x, 'x')
          const y = checkFraction(region.y, 'y')
          const width = checkFraction(region.width, 'width')
          const height = checkFraction(region.height, 'height')
          if (width <= 0 || height <= 0) {
            throw new Error(
              `region.width and region.height must be greater than 0 (received ${width} and ${height})`
            )
          }
          const clampedWidth = Math.min(width, 1 - x)
          const clampedHeight = Math.min(height, 1 - y)
          if (clampedWidth <= 0 || clampedHeight <= 0) { throw new Error(`region is outside the image: x=${x}, y=${y} leaves no area to sample`) }
          return {
            x,
            y,
            width: clampedWidth,
            height: clampedHeight,
          }
        }
        function regionToPixelRect (region, width, height) {
          const { x, y, width: w, height: h } = validateRegion(region)
          const left = Math.min(Math.max(Math.round(x * width), 0), Math.max(width - 1, 0))
          const top = Math.min(Math.max(Math.round(y * height), 0), Math.max(height - 1, 0))
          const rectWidth = Math.min(Math.max(Math.round(w * width), 1), width - left)
          const rectHeight = Math.min(Math.max(Math.round(h * height), 1), height - top)
          return {
            left,
            top,
            width: rectWidth,
            height: rectHeight,
          }
        }
        function allocateLike (source, length) {
          return source instanceof Uint8ClampedArray
            ? new Uint8ClampedArray(length)
            : new Uint8Array(length)
        }
        function cropPixelData (pixels, region) {
          if (!region) return pixels
          const { width, height } = pixels
          if (!width || !height) return pixels
          const rect = regionToPixelRect(region, width, height)
          if (rect.left === 0 && rect.top === 0 && rect.width === width && rect.height === height) { return pixels }
          const rowBytes = rect.width * 4
          const cropped = allocateLike(pixels.data, rowBytes * rect.height)
          for (let row = 0; row < rect.height; row++) {
            const srcStart = ((rect.top + row) * width + rect.left) * 4
            cropped.set(pixels.data.subarray(srcStart, srcStart + rowBytes), row * rowBytes)
          }
          return {
            data: cropped,
            width: rect.width,
            height: rect.height,
            colorSpace: pixels.colorSpace,
          }
        }
        // src/pipeline.ts
        function validateOptions (options) {
          let { colorCount, quality } = options
          if (typeof colorCount === 'undefined' || !Number.isInteger(colorCount)) colorCount = 10
          else if (colorCount === 1) {
            throw new Error(
              'colorCount should be between 2 and 20. To get one color, call getColor() instead of getPalette()'
            )
          } else {
            colorCount = Math.max(colorCount, 2)
            colorCount = Math.min(colorCount, 20)
          }
          if (typeof quality === 'undefined' || !Number.isInteger(quality) || quality < 1) { quality = 10 }
          const ignoreWhite = options.ignoreWhite !== void 0 ? !!options.ignoreWhite : true
          const whiteThreshold =
            typeof options.whiteThreshold === 'number' ? options.whiteThreshold : 250
          const alphaThreshold =
            typeof options.alphaThreshold === 'number' ? options.alphaThreshold : 125
          const minSaturation =
            typeof options.minSaturation === 'number'
              ? Math.max(0, Math.min(1, options.minSaturation))
              : 0
          const colorSpace = options.colorSpace ?? 'oklch'
          const gamut = options.gamut ?? 'srgb'
          const region = options.region !== void 0 ? validateRegion(options.region) : void 0
          return {
            colorCount,
            quality,
            ignoreWhite,
            whiteThreshold,
            alphaThreshold,
            minSaturation,
            colorSpace,
            gamut,
            region,
          }
        }
        function resolveOutputGamut (pixelArray, nativeGamut, requested) {
          if (requested === 'srgb') return 'srgb'
          if (nativeGamut !== 'display-p3') return 'srgb'
          if (requested === 'auto') {
            return pixelArray.some(([r, g, b]) => isOutOfSrgbGamut(r, g, b))
              ? 'display-p3'
              : 'srgb'
          }
          return 'display-p3'
        }
        function createPixelArray (data, pixelCount, quality, filterOptions) {
          const {
            ignoreWhite = true,
            whiteThreshold = 250,
            alphaThreshold = 125,
            minSaturation = 0,
          } = filterOptions
          const pixelArray = []
          for (let i = 0; i < pixelCount; i += quality) {
            const offset = i * 4
            const r = data[offset]
            const g = data[offset + 1]
            const b = data[offset + 2]
            const a = data[offset + 3]
            if (a !== void 0 && a < alphaThreshold) continue
            if (ignoreWhite && r > whiteThreshold && g > whiteThreshold && b > whiteThreshold) { continue }
            if (minSaturation > 0) {
              const max = Math.max(r, g, b)
              if (max === 0 || (max - Math.min(r, g, b)) / max < minSaturation) continue
            }
            pixelArray.push([r, g, b])
          }
          return pixelArray
        }
        function computeFallbackColor (data, pixelCount, quality) {
          let rTotal = 0
          let gTotal = 0
          let bTotal = 0
          let count = 0
          for (let i = 0; i < pixelCount; i += quality) {
            const offset = i * 4
            rTotal += data[offset]
            gTotal += data[offset + 1]
            bTotal += data[offset + 2]
            count++
          }
          if (count === 0) return null
          return [
            Math.round(rTotal / count),
            Math.round(gTotal / count),
            Math.round(bTotal / count),
          ]
        }
        function extractPalette (data, width, height, opts, quantizer, pixelColorSpace = 'srgb') {
          const pixelCount = width * height
          const filterOptions = {
            ignoreWhite: opts.ignoreWhite,
            whiteThreshold: opts.whiteThreshold,
            alphaThreshold: opts.alphaThreshold,
            minSaturation: opts.minSaturation,
          }
          let pixelArray = createPixelArray(data, pixelCount, opts.quality, filterOptions)
          if (pixelArray.length === 0) {
            pixelArray = createPixelArray(data, pixelCount, opts.quality, {
              ...filterOptions,
              ignoreWhite: false,
            })
          }
          if (pixelArray.length === 0) {
            pixelArray = createPixelArray(data, pixelCount, opts.quality, {
              ...filterOptions,
              ignoreWhite: false,
              alphaThreshold: 0,
            })
          }
          const nativeGamut = pixelColorSpace
          const outputGamut = resolveOutputGamut(pixelArray, nativeGamut, opts.gamut)
          const toOutput = c => (nativeGamut === outputGamut ? c : p3ToSrgb(c[0], c[1], c[2]))
          let quantized
          const seenColors = /* @__PURE__ */ new Set()
          const uniqueColors = []
          for (const color of pixelArray) {
            const key = color.join(',')
            if (!seenColors.has(key)) {
              seenColors.add(key)
              uniqueColors.push(color)
              if (uniqueColors.length > opts.colorCount) break
            }
          }
          if (uniqueColors.length <= opts.colorCount) {
            const countMap = /* @__PURE__ */ new Map()
            for (const color of pixelArray) {
              const key = color.join(',')
              countMap.set(key, (countMap.get(key) || 0) + 1)
            }
            quantized = uniqueColors.map(color => ({
              color,
              population: countMap.get(color.join(',')),
            }))
          } else if (opts.colorSpace === 'oklch') {
            const scaled = pixelsRgbToOklchScaled(pixelArray, nativeGamut)
            quantized = paletteOklchScaledToRgb(
              quantizer.quantize(scaled, opts.colorCount),
              nativeGamut
            )
          } else quantized = quantizer.quantize(pixelArray, opts.colorCount)
          if (quantized.length > 0) {
            const totalPopulation = quantized.reduce((sum, q) => sum + q.population, 0)
            return quantized.map(({ color, population }) => {
              const [r2, g2, b2] = toOutput(color)
              return createColor(
                r2,
                g2,
                b2,
                population,
                totalPopulation > 0 ? population / totalPopulation : 0,
                outputGamut
              )
            })
          }
          const fallback = computeFallbackColor(data, pixelCount, opts.quality)
          if (!fallback) return null
          const [r, g, b] = toOutput(fallback)
          return [createColor(r, g, b, 1, 1, outputGamut)]
        }
        // src/progressive.ts
        const PASSES = [
          {
            divisor: 16,
            progress: 0.06,
          },
          {
            divisor: 4,
            progress: 0.25,
          },
          {
            divisor: 1,
            progress: 1,
          },
        ]
        function yieldToMain () {
          return new Promise(resolve => setTimeout(resolve, 0))
        }
        async function * extractProgressive (
          data,
          width,
          height,
          opts,
          quantizer,
          signal,
          pixelColorSpace = 'srgb'
        ) {
          for (let i = 0; i < PASSES.length; i++) {
            if (signal?.aborted) throw signal.reason ?? new DOMException('Aborted', 'AbortError')
            const pass = PASSES[i]
            const passOpts = {
              ...opts,
              quality: opts.quality * pass.divisor,
            }
            const palette = extractPalette(
              data,
              width,
              height,
              passOpts,
              quantizer,
              pixelColorSpace
            )
            const done = i === PASSES.length - 1
            yield {
              palette: palette ?? [],
              progress: pass.progress,
              done,
            }
            if (!done) await yieldToMain()
          }
        }
        // src/swatches.ts
        const TARGETS = [
          {
            role: 'Vibrant',
            targetL: 0.65,
            minL: 0.4,
            maxL: 0.85,
            targetC: 0.2,
            minC: 0.08,
          },
          {
            role: 'Muted',
            targetL: 0.65,
            minL: 0.4,
            maxL: 0.85,
            targetC: 0.04,
            minC: 0,
          },
          {
            role: 'DarkVibrant',
            targetL: 0.3,
            minL: 0,
            maxL: 0.45,
            targetC: 0.2,
            minC: 0.08,
          },
          {
            role: 'DarkMuted',
            targetL: 0.3,
            minL: 0,
            maxL: 0.45,
            targetC: 0.04,
            minC: 0,
          },
          {
            role: 'LightVibrant',
            targetL: 0.85,
            minL: 0.7,
            maxL: 1,
            targetC: 0.2,
            minC: 0.08,
          },
          {
            role: 'LightMuted',
            targetL: 0.85,
            minL: 0.7,
            maxL: 1,
            targetC: 0.04,
            minC: 0,
          },
        ]
        const WEIGHT_L = 6
        const WEIGHT_C = 3
        const WEIGHT_POP = 1
        function score (color, target, maxPopulation) {
          const { l, c } = color.oklch()
          if (l < target.minL || l > target.maxL) return -Infinity
          if (c < target.minC) return -Infinity
          const lDist = 1 - Math.abs(l - target.targetL)
          const cDist = 1 - Math.min(Math.abs(c - target.targetC) / 0.2, 1)
          const pop = maxPopulation > 0 ? color.population / maxPopulation : 0
          return lDist * WEIGHT_L + cDist * WEIGHT_C + pop * WEIGHT_POP
        }
        const WHITE = createColor(255, 255, 255, 0)
        const BLACK = createColor(0, 0, 0, 0)
        function textColors (color) {
          return {
            title: color.isDark ? WHITE : BLACK,
            body: color.isDark ? WHITE : BLACK,
          }
        }
        function classifySwatches (palette) {
          const maxPopulation = Math.max(...palette.map(c => c.population), 1)
          const assignments = []
          for (const target of TARGETS) {
            let bestColor = null
            let bestScore = -Infinity
            for (const color of palette) {
              const s = score(color, target, maxPopulation)
              if (s > bestScore) {
                bestScore = s
                bestColor = color
              }
            }
            if (bestColor && bestScore > -Infinity) {
              assignments.push({
                role: target.role,
                color: bestColor,
                score: bestScore,
              })
            }
          }
          const used = /* @__PURE__ */ new Set()
          const result = {}
          assignments.sort((a, b) => b.score - a.score)
          for (const assignment of assignments) {
            if (used.has(assignment.color)) {
              const target = TARGETS.find(t => t.role === assignment.role)
              let fallback = null
              let fallbackScore = -Infinity
              for (const color of palette) {
                if (used.has(color)) continue
                const s = score(color, target, maxPopulation)
                if (s > fallbackScore) {
                  fallbackScore = s
                  fallback = color
                }
              }
              if (fallback && fallbackScore > -Infinity) {
                used.add(fallback)
                const { title, body } = textColors(fallback)
                result[assignment.role] = {
                  color: fallback,
                  role: assignment.role,
                  titleTextColor: title,
                  bodyTextColor: body,
                }
              } else result[assignment.role] = null
            } else {
              used.add(assignment.color)
              const { title, body } = textColors(assignment.color)
              result[assignment.role] = {
                color: assignment.color,
                role: assignment.role,
                titleTextColor: title,
                bodyTextColor: body,
              }
            }
          }
          for (const target of TARGETS) if (!(target.role in result)) result[target.role] = null
          return result
        }
        // src/quantizers/mmcq.ts
        const SIGBITS = 5
        const RSHIFT = 8 - SIGBITS
        const MAX_ITERATIONS = 1e3
        const FRACT_BY_POPULATIONS = 0.75
        const HISTO_SIZE = 1 << (3 * SIGBITS)
        function getColorIndex (r, g, b) {
          return (r << (2 * SIGBITS)) + (g << SIGBITS) + b
        }
        const VBox = class _VBox {
          constructor (r1, r2, g1, g2, b1, b2, histo) {
            this.r1 = r1
            this.r2 = r2
            this.g1 = g1
            this.g2 = g2
            this.b1 = b1
            this.b2 = b2
            this.histo = histo
          }

          volume (force = false) {
            if (this._volume === void 0 || force) {
              this._volume =
                (this.r2 - this.r1 + 1) * (this.g2 - this.g1 + 1) * (this.b2 - this.b1 + 1)
            }
            return this._volume
          }

          count (force = false) {
            if (this._count === void 0 || force) {
              let npix = 0
              for (let i = this.r1; i <= this.r2; i++) {
                for (let j = this.g1; j <= this.g2; j++) {
                  for (let k = this.b1; k <= this.b2; k++) { npix += this.histo[getColorIndex(i, j, k)] || 0 }
                }
              }
              this._count = npix
            }
            return this._count
          }

          copy () {
            return new _VBox(this.r1, this.r2, this.g1, this.g2, this.b1, this.b2, this.histo)
          }

          avg (force = false) {
            if (this._avg === void 0 || force) {
              const mult = 1 << RSHIFT
              if (this.r1 === this.r2 && this.g1 === this.g2 && this.b1 === this.b2) { this._avg = [this.r1 << RSHIFT, this.g1 << RSHIFT, this.b1 << RSHIFT] } else {
                let ntot = 0
                let rsum = 0
                let gsum = 0
                let bsum = 0
                for (let i = this.r1; i <= this.r2; i++) {
                  for (let j = this.g1; j <= this.g2; j++) {
                    for (let k = this.b1; k <= this.b2; k++) {
                      const hval = this.histo[getColorIndex(i, j, k)] || 0
                      ntot += hval
                      rsum += hval * (i + 0.5) * mult
                      gsum += hval * (j + 0.5) * mult
                      bsum += hval * (k + 0.5) * mult
                    }
                  }
                }
                if (ntot) this._avg = [~~(rsum / ntot), ~~(gsum / ntot), ~~(bsum / ntot)]
                else {
                  this._avg = [
                    ~~((mult * (this.r1 + this.r2 + 1)) / 2),
                    ~~((mult * (this.g1 + this.g2 + 1)) / 2),
                    ~~((mult * (this.b1 + this.b2 + 1)) / 2),
                  ]
                }
              }
            }
            return this._avg
          }
        }
        const PQueue = class {
          constructor (comparator) {
            this.comparator = comparator
            this.contents = []
            this.sorted = false
          }

          sort () {
            this.contents.sort(this.comparator)
            this.sorted = true
          }

          push (item) {
            this.contents.push(item)
            this.sorted = false
          }

          peek (index) {
            if (!this.sorted) this.sort()
            return this.contents[index ?? this.contents.length - 1]
          }

          pop () {
            if (!this.sorted) this.sort()
            return this.contents.pop()
          }

          size () {
            return this.contents.length
          }

          map (fn) {
            return this.contents.map(fn)
          }
        }
        function getHisto (pixels) {
          const histo = new Uint32Array(HISTO_SIZE)
          for (const pixel of pixels) {
            const rval = pixel[0] >> RSHIFT
            const gval = pixel[1] >> RSHIFT
            const bval = pixel[2] >> RSHIFT
            histo[getColorIndex(rval, gval, bval)]++
          }
          return histo
        }
        function vboxFromPixels (pixels, histo) {
          let rmin = 1e6
          let rmax = 0
          let gmin = 1e6
          let gmax = 0
          let bmin = 1e6
          let bmax = 0
          for (const pixel of pixels) {
            const rval = pixel[0] >> RSHIFT
            const gval = pixel[1] >> RSHIFT
            const bval = pixel[2] >> RSHIFT
            if (rval < rmin) rmin = rval
            else if (rval > rmax) rmax = rval
            if (gval < gmin) gmin = gval
            else if (gval > gmax) gmax = gval
            if (bval < bmin) bmin = bval
            else if (bval > bmax) bmax = bval
          }
          return new VBox(rmin, rmax, gmin, gmax, bmin, bmax, histo)
        }
        function medianCutApply (histo, vbox) {
          if (!vbox.count()) return void 0
          if (vbox.count() === 1) return [vbox.copy(), null]
          const rw = vbox.r2 - vbox.r1 + 1
          const gw = vbox.g2 - vbox.g1 + 1
          const bw = vbox.b2 - vbox.b1 + 1
          const maxw = Math.max(rw, gw, bw)
          let total = 0
          const partialsum = []
          const lookaheadsum = []
          if (maxw === rw) {
            for (let i = vbox.r1; i <= vbox.r2; i++) {
              let sum = 0
              for (let j = vbox.g1; j <= vbox.g2; j++) { for (let k = vbox.b1; k <= vbox.b2; k++) sum += histo[getColorIndex(i, j, k)] || 0 }
              total += sum
              partialsum[i] = total
            }
          } else if (maxw === gw) {
            for (let i = vbox.g1; i <= vbox.g2; i++) {
              let sum = 0
              for (let j = vbox.r1; j <= vbox.r2; j++) { for (let k = vbox.b1; k <= vbox.b2; k++) sum += histo[getColorIndex(j, i, k)] || 0 }
              total += sum
              partialsum[i] = total
            }
          } else {
            for (let i = vbox.b1; i <= vbox.b2; i++) {
              let sum = 0
              for (let j = vbox.r1; j <= vbox.r2; j++) { for (let k = vbox.g1; k <= vbox.g2; k++) sum += histo[getColorIndex(j, k, i)] || 0 }
              total += sum
              partialsum[i] = total
            }
          }
          partialsum.forEach((d, i) => {
            lookaheadsum[i] = total - d
          })
          function doCut (color) {
            const dim1 = color + '1'
            const dim2 = color + '2'
            for (let i = vbox[dim1]; i <= vbox[dim2]; i++) {
              if (partialsum[i] > total / 2) {
                const vbox1 = vbox.copy()
                const vbox2 = vbox.copy()
                const left = i - vbox[dim1]
                const right = vbox[dim2] - i
                let d2
                if (left <= right) d2 = Math.min(vbox[dim2] - 1, ~~(i + right / 2))
                else d2 = Math.max(vbox[dim1], ~~(i - 1 - left / 2))
                while (!partialsum[d2]) d2++
                let count2 = lookaheadsum[d2]
                while (!count2 && partialsum[d2 - 1]) count2 = lookaheadsum[--d2]
                vbox1[dim2] = d2
                vbox2[dim1] = vbox1[dim2] + 1
                return [vbox1, vbox2]
              }
            }
            return void 0
          }
          if (maxw === rw) return doCut('r')
          if (maxw === gw) return doCut('g')
          return doCut('b')
        }
        function iterate (pq, target, histo) {
          let ncolors = pq.size()
          let niters = 0
          while (niters < MAX_ITERATIONS) {
            if (ncolors >= target) return
            niters++
            const vbox = pq.pop()
            if (!vbox.count()) {
              pq.push(vbox)
              continue
            }
            const result = medianCutApply(histo, vbox)
            if (!result || !result[0]) return
            pq.push(result[0])
            if (result[1]) {
              pq.push(result[1])
              ncolors++
            }
          }
        }
        function quantize (pixels, maxColors) {
          if (!pixels.length || maxColors < 2 || maxColors > 256) return []
          const histo = getHisto(pixels)
          const vbox = vboxFromPixels(pixels, histo)
          const pq = new PQueue((a, b) => a.count() - b.count())
          pq.push(vbox)
          iterate(pq, FRACT_BY_POPULATIONS * maxColors, histo)
          const pq2 = new PQueue((a, b) => a.count() * a.volume() - b.count() * b.volume())
          while (pq.size()) pq2.push(pq.pop())
          iterate(pq2, maxColors, histo)
          const results = []
          while (pq2.size()) {
            const box = pq2.pop()
            results.push({
              color: box.avg(),
              population: box.count(),
            })
          }
          return results
        }
        const MmcqQuantizer = class {
          async init () {}
          quantize (pixels, maxColors) {
            return quantize(pixels, maxColors)
          }
        }
        // src/resolve-loader.ts
        async function resolveDefaultLoader () {
          const isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined'
          if (isBrowser) {
            const { BrowserPixelLoader: BrowserPixelLoader2 } = await Promise.resolve()
              .then(function () {
                return require('e9fbc69a32b740d')
              })
              .then(res => (init_browser(), browser_exports))
            return new BrowserPixelLoader2()
          } else {
            const { NodePixelLoader: NodePixelLoader2 } = await Promise.resolve().then(
              () => (init_node(), node_exports)
            )
            return new NodePixelLoader2()
          }
        }
        // src/deprecate.ts
        const warned = /* @__PURE__ */ new Set()
        function deprecate (message) {
          if (warned.has(message)) return
          warned.add(message)
          console.warn(`[colorthief] Deprecation: ${message}`)
        }
        // src/api.ts
        let globalLoader = null
        let globalQuantizer = null
        function configure (opts) {
          if (opts.loader) globalLoader = opts.loader
          if (opts.quantizer) globalQuantizer = opts.quantizer
        }
        async function getLoader (perCall) {
          if (perCall) return perCall
          if (globalLoader) return globalLoader
          globalLoader = await resolveDefaultLoader()
          return globalLoader
        }
        async function getQuantizer (perCall) {
          if (perCall) {
            await perCall.init()
            return perCall
          }
          if (globalQuantizer) return globalQuantizer
          const q = new MmcqQuantizer()
          await q.init()
          globalQuantizer = q
          return q
        }
        function checkAborted (signal) {
          if (signal?.aborted) throw signal.reason ?? new DOMException('Aborted', 'AbortError')
        }
        function warnWorkerDeprecated () {
          deprecate(
            'the `worker` option is ignored as of v3 and will be removed in v4. Offloading cost more than it saved and returned different colors than the default path. To move work off the main thread, run Color Thief inside your own worker \u2014 see the README.'
          )
        }
        async function loadPixels (source, options, region) {
          checkAborted(options?.signal)
          const loader = await getLoader(options?.loader)
          const pixels = await loader.load(source, options?.signal, options?.gamut ?? 'srgb')
          return cropPixelData(pixels, region)
        }
        async function getColor (source, options) {
          const palette = await getPalette(source, {
            colorCount: 5,
            ...options,
          })
          return palette ? palette[0] : null
        }
        async function getPalette (source, options) {
          const opts = validateOptions(options ?? {})
          checkAborted(options?.signal)
          if (options?.worker) warnWorkerDeprecated()
          const [pixels, quantizer] = await Promise.all([
            loadPixels(source, options, opts.region),
            getQuantizer(options?.quantizer),
          ])
          checkAborted(options?.signal)
          return extractPalette(
            pixels.data,
            pixels.width,
            pixels.height,
            opts,
            quantizer,
            pixels.colorSpace ?? 'srgb'
          )
        }
        async function getSwatches (source, options) {
          const palette = await getPalette(source, {
            colorCount: 16,
            ...options,
          })
          return classifySwatches(palette ?? [])
        }
        async function * getPaletteProgressive (source, options) {
          const opts = validateOptions(options ?? {})
          if (options?.worker) warnWorkerDeprecated()
          const [pixels, quantizer] = await Promise.all([
            loadPixels(source, options, opts.region),
            getQuantizer(options?.quantizer),
          ])
          yield * extractProgressive(
            pixels.data,
            pixels.width,
            pixels.height,
            opts,
            quantizer,
            options?.signal,
            pixels.colorSpace ?? 'srgb'
          )
        }
        // src/sync.ts
        init_canvas_utils()
        const defaultQuantizer = new MmcqQuantizer()
        function getColorSync (source, options) {
          const palette = getPaletteSync(source, {
            colorCount: 5,
            ...options,
          })
          return palette ? palette[0] : null
        }
        function getPaletteSync (source, options) {
          const opts = validateOptions(options ?? {})
          const quantizer = options?.quantizer ?? defaultQuantizer
          const pixels = cropPixelData(loadPixelsSync(source, opts.gamut), opts.region)
          return extractPalette(
            pixels.data,
            pixels.width,
            pixels.height,
            opts,
            quantizer,
            pixels.colorSpace ?? 'srgb'
          )
        }
        function getSwatchesSync (source, options) {
          const palette = getPaletteSync(source, {
            colorCount: 16,
            ...options,
          })
          return classifySwatches(palette ?? [])
        }
        function loadPixelsSync (source, gamut) {
          if (typeof HTMLImageElement !== 'undefined' && source instanceof HTMLImageElement) { return loadFromImage(source, gamut) }
          if (typeof HTMLCanvasElement !== 'undefined' && source instanceof HTMLCanvasElement) { return readFromContext(source.getContext('2d'), source.width, source.height, gamut) }
          if (typeof ImageData !== 'undefined' && source instanceof ImageData) {
            return {
              data: source.data,
              width: source.width,
              height: source.height,
              colorSpace: source.colorSpace ?? 'srgb',
            }
          }
          if (typeof HTMLVideoElement !== 'undefined' && source instanceof HTMLVideoElement) { return loadFromVideo(source, gamut) }
          if (typeof ImageBitmap !== 'undefined' && source instanceof ImageBitmap) {
            return readViaCanvas(source.width, source.height, gamut, ctx =>
              ctx.drawImage(source, 0, 0)
            )
          }
          if (typeof OffscreenCanvas !== 'undefined' && source instanceof OffscreenCanvas) {
            const ctx = source.getContext('2d')
            if (!ctx) throw new Error('Could not get 2D context from OffscreenCanvas.')
            return readFromContext(ctx, source.width, source.height, gamut)
          }
          throw new Error(
            'Unsupported source type. Expected HTMLImageElement, HTMLCanvasElement, HTMLVideoElement, ImageData, ImageBitmap, or OffscreenCanvas.'
          )
        }
        function loadFromImage (img, gamut) {
          if (!img.complete) {
            throw new Error(
              'Image has not finished loading. Wait for the "load" event before calling getColorSync/getPaletteSync.'
            )
          }
          if (!img.naturalWidth) { throw new Error('Image has no dimensions. It may not have loaded successfully.') }
          return readViaCanvas(img.naturalWidth, img.naturalHeight, gamut, ctx =>
            ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight)
          )
        }
        function loadFromVideo (video, gamut) {
          if (video.readyState < 2) {
            throw new Error(
              'Video is not ready. Wait for the "loadeddata" or "canplay" event before calling getColorSync/getPaletteSync.'
            )
          }
          const width = video.videoWidth
          const height = video.videoHeight
          if (!width || !height) { throw new Error('Video has no dimensions. It may not have loaded successfully.') }
          return readViaCanvas(width, height, gamut, ctx =>
            ctx.drawImage(video, 0, 0, width, height)
          )
        }
        // src/observe.ts
        function observe (source, options) {
          const { throttle = 200, onChange, ...extractionOptions } = options
          let stopped = false
          let rafId = null
          let mutationObserver = null
          let lastExtractTime = 0
          const cleanups = []
          function extract () {
            try {
              const palette = getPaletteSync(source, extractionOptions)
              if (palette && palette.length > 0) onChange(palette)
            } catch {}
          }
          function tick () {
            if (stopped) return
            const now = performance.now()
            if (now - lastExtractTime >= throttle) {
              if (source instanceof HTMLVideoElement) {
                if (source.readyState >= 2 && !source.paused && !source.ended) {
                  extract()
                  lastExtractTime = now
                }
              } else {
                extract()
                lastExtractTime = now
              }
            }
            rafId = requestAnimationFrame(tick)
          }
          if (source instanceof HTMLImageElement) {
            if (source.complete && source.naturalWidth) extract()
            else {
              const onLoad = () => {
                extract()
                source.removeEventListener('load', onLoad)
              }
              source.addEventListener('load', onLoad)
              cleanups.push(() => source.removeEventListener('load', onLoad))
            }
            mutationObserver = new MutationObserver(() => {
              if (source.complete && source.naturalWidth) extract()
              else {
                const onLoad = () => {
                  extract()
                  source.removeEventListener('load', onLoad)
                }
                source.addEventListener('load', onLoad)
              }
            })
            mutationObserver.observe(source, {
              attributes: true,
              attributeFilter: ['src', 'srcset'],
            })
          } else if (source instanceof HTMLVideoElement) {
            rafId = requestAnimationFrame(tick)
            const onSeeked = () => {
              if (!stopped) extract()
            }
            source.addEventListener('seeked', onSeeked)
            cleanups.push(() => source.removeEventListener('seeked', onSeeked))
          } else rafId = requestAnimationFrame(tick)
          return {
            stop () {
              stopped = true
              if (rafId !== null) {
                cancelAnimationFrame(rafId)
                rafId = null
              }
              if (mutationObserver) {
                mutationObserver.disconnect()
                mutationObserver = null
              }
              for (const fn of cleanups) fn()
              cleanups.length = 0
            },
          }
        }
      },
      { e9fbc69a32b740d: 'gdVR4', '@parcel/transformer-js/src/esmodule-helpers.js': '7us2n' },
    ],
    gdVR4: [
      function (require, module, exports, __globalThis) {
        module.exports = import('./dist.a40bcfc0.js').then(() => module.bundle.root('aeReb'))
      },
      { aeReb: 'aeReb' },
    ],
    gGE1i: [
      function (require, module, exports, __globalThis) {
        /**
         * Formats a semicolon separated string of artists into a comma separated string with an ampersand at the end
         */ const parcelHelpers = require('@parcel/transformer-js/src/esmodule-helpers.js')
        parcelHelpers.defineInteropFlag(exports)
        parcelHelpers.export(exports, 'formatArtists', () => formatArtists)
        /**
         * Validates if a string is a valid Discord ID Snowflake (17-19 digits)
         */ parcelHelpers.export(exports, 'isValid', () => isValid)
        function formatArtists (artistString) {
          const artists = artistString.split('; ').filter(Boolean)
          if (artists.length <= 1) return artists[0] || ''
          return artists.join(', ').replace(/, ([^,]*)$/, ' & $1')
        }
        function isValid (id) {
          return /^\d{17,19}$/.test(id)
        }
      },
      { '@parcel/transformer-js/src/esmodule-helpers.js': '7us2n' },
    ],
    '86dbv': [
      function (require, module, exports, __globalThis) {
        const parcelHelpers = require('@parcel/transformer-js/src/esmodule-helpers.js')
        parcelHelpers.defineInteropFlag(exports)
        parcelHelpers.export(exports, 'RealtimeService', () => RealtimeService)
        class RealtimeService {
          constructor (url, userId, onMessage) {
            this.ws = null
            this.onMessage = onMessage
            this.userId = userId
            this.connect(url)
          }

          connect (url) {
            this.ws = new WebSocket(url)
            this.ws.onopen = () => {
              console.log('Websocket connected - sending initialize')
              this.ws.send(
                JSON.stringify({
                  op: 2,
                  d: {
                    subscribe_to_id: this.userId,
                  },
                })
              )
              if (!this.heartbeat) {
                this.heartbeat = setInterval(() => {
                  this.ws.send(
                    JSON.stringify({
                      op: 3,
                    })
                  )
                }, 30000)
              }
            }
            this.ws.onmessage = event => {
              const data = JSON.parse(event.data)
              this.onMessage(data)
            }
            this.ws.onerror = error => {
              console.error('WebSocket error:', error)
            }
            this.ws.onclose = event => {
              console.log(`WebSocket closed: code=${event.code}, reason=${event.reason}`)
              clearInterval(this.heartbeat)
            }
          }

          send (data) {
            if (this.ws?.readyState === WebSocket.OPEN) this.ws.send(JSON.stringify(data))
            else console.warn('WebSocket not open - message dropped')
          }

          disconnect () {
            this.ws?.close()
          }
        }
      },
      { '@parcel/transformer-js/src/esmodule-helpers.js': '7us2n' },
    ],
  },
  ['1y3be', 'gNc1f'],
  'gNc1f',
  'parcelRequire07e2',
  {}
)

// # sourceMappingURL=Apple Music Effect.0f289648.js.map
