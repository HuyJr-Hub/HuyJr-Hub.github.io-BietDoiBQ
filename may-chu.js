// Worker chạy máy chủ phòng (bq.wasm). Nhận: mo, tin, thoat. Gửi: xong, tin, dong, so
const V = self.location.search; importScripts('wasm_exec.js' + V);
self.bqGui = (id, d, vt) => postMessage({ k: 'tin', id, d, vt }); self.bqDong = id => postMessage({ k: 'dong', id }); self.bqSo = d => postMessage({ k: 'so', d }); self.bqXong = () => postMessage({ k: 'xong' });
onmessage = async e => {
  const m = e.data; if (m.k == 'tin') return bqNhan(m.id, m.d); if (m.k == 'mo') return bqMo(m.id); if (m.k == 'thoat') return bqThoat(m.id);
  if (m.k == 'dau') try {
    const go = new Go(), [w, maps, weapons] = await Promise.all([fetch('bq.wasm' + V).then(r => { if (!r.ok) throw Error('bq.wasm ' + r.status); return r.arrayBuffer() }), fetch('maps.json' + V).then(r => r.text()), fetch('weapons.json' + V).then(r => r.text())]);
    self.bqDuLieu = { maps, weapons, so: m.so, dat: m.dat }; const { instance } = await WebAssembly.instantiate(w, go.importObject); await go.run(instance); postMessage({ k: 'hong', d: 'máy chủ phòng đã dừng' })
  } catch (x) { postMessage({ k: 'hong', d: String(x?.message || x) }) }
};
