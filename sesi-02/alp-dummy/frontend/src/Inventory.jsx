import React, { useEffect, useState } from 'react';

export function Inventory({ api, version }) {
  const [list, setList] = useState({ rows: [], loading: true, error: '' });
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [notice, setNotice] = useState('');

  async function refresh(signal) {
    setList((current) => ({ ...current, loading: true, error: '' }));
    try {
      const rows = await api.getItems({ signal });
      if (!signal?.aborted) setList({ rows, loading: false, error: '' });
    } catch (error) {
      if (!signal?.aborted) {
        setList((current) => ({ ...current, loading: false, error: error.message }));
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    refresh(controller.signal);
    return () => controller.abort();
  }, [api]);

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setSaveError('');
    setNotice('');
    try {
      const item = await api.createItem(name);
      setName('');
      setNotice(`Item “${item.name}” disimpan.`);
      await refresh();
    } catch (error) {
      setSaveError(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main>
      <header>
        <h1>Inventaris ALP</h1>
        <nav aria-label="Versi API client">
          <a href="?client=before" aria-current={version === 'before' ? 'page' : undefined}>Before</a>
          <a href="?client=after" aria-current={version === 'after' ? 'page' : undefined}>After</a>
        </nav>
      </header>

      <section aria-labelledby="form-heading">
        <h2 id="form-heading">Tambah item</h2>
        <form onSubmit={submit}>
          <label htmlFor="item-name">Nama item</label>
          <div className="form-controls">
            <input id="item-name" name="name" value={name}
              onChange={(event) => setName(event.target.value)} disabled={saving} />
            <button type="submit" disabled={saving || list.loading}>{saving ? 'Menyimpan…' : 'Simpan'}</button>
          </div>
        </form>
        {saveError && <p role="alert">{saveError}</p>}
        {notice && <p role="status">{notice}</p>}
      </section>

      <section aria-labelledby="list-heading" aria-busy={list.loading}>
        <div className="list-header">
          <h2 id="list-heading">Daftar item</h2>
          <button type="button" className="secondary" disabled={list.loading || saving}
            onClick={() => refresh()}>Muat ulang daftar</button>
        </div>
        {list.loading && <p role="status">Memuat daftar…</p>}
        {list.error && <p role="alert">{list.error}</p>}
        {!list.loading && !list.error && list.rows.length === 0 && <p>Belum ada item.</p>}
        {list.rows.length > 0 && (
          <ul aria-label="Item tersimpan">
            {list.rows.map(({ id, name }) => <li key={id}><span>{name}</span><span className="item-id">#{id}</span></li>)}
          </ul>
        )}
      </section>
    </main>
  );
}
