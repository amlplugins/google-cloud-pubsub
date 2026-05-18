/**
 * @amlplugins/google-cloud-pubsub
 *
 * Thin namespaced re-export of the native @google-cloud/pubsub SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Cloud Pub/Sub.
 */

import * as _sdk from "@google-cloud/pubsub";
export * from "@google-cloud/pubsub";
export { _sdk as sdk };
export default _sdk;
