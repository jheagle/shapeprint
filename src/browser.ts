/**
 * The browser bundle entry: the shapeprint global holds every function once, by name.
 */

// `export *` re-exports every named export but never the default one, so the global does not hold every function a
// second time under `default`.
export * from './index'
