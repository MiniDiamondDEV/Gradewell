// Bridge between the extension popup and an open Gradewell tab.
document.documentElement.dataset.gwExt = '1';
window.postMessage({ source: 'gw-ext', type: 'GW_PING' }, location.origin);
chrome.runtime.onMessage.addListener((msg, _sender, send) => {
  if (!msg || msg.type !== 'GW_IMPORT') return;
  let done = false;
  const finish = r => { if (!done) { done = true; window.removeEventListener('message', onReply); send(r); } };
  const onReply = e => {
    if (e.source === window && e.data && e.data.source === 'gw-app' && e.data.type === 'GW_RESULT') finish(e.data);
  };
  window.addEventListener('message', onReply);
  window.postMessage({ source: 'gw-ext', type: 'GW_IMPORT', data: msg.data }, location.origin);
  setTimeout(() => finish({ ok: false, msg: 'Gradewell did not answer. Reload the Gradewell tab and try again.' }), 5000);
  return true;
});
