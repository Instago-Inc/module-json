(function(){
  function parseSafe(str, fallback){
    try { return JSON.parse(''+(str||'')); } catch { return (fallback===undefined? null : fallback); }
  }
  function stringify(obj){
    try { return JSON.stringify(obj); } catch { return ''; }
  }
  function tryParse(str){
    try { return JSON.parse(''+(str||'')); } catch { return undefined; }
  }
  function merge(target, source){
    target = (target && typeof target==='object') ? target : {};
    source = (source && typeof source==='object') ? source : {};
    const out = Array.isArray(target)? target.slice() : Object.assign({}, target);
    Object.keys(source).forEach(k => { out[k] = source[k]; });
    return out;
  }
  module.exports = { parseSafe, stringify, tryParse, merge };
})();

if (require.main === module) {
  try {
    const a = module.exports.parseSafe('{"x":1}', null);
    if (!a || a.x !== 1) throw new Error('parseSafe failed');
    if (module.exports.tryParse('bad') !== undefined) throw new Error('tryParse should return undefined');
    const merged = module.exports.merge({ a: 1 }, { b: 2 });
    if (merged.a !== 1 || merged.b !== 2) throw new Error('merge failed');
    if (!module.exports.stringify({ a: 1 }).startsWith('{')) throw new Error('stringify failed');
    console.log('ok');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
