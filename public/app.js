const state = {
  active: 'generos',
  caches: {
    generos: [],
    filmes: [],
    salas: [],
    sessoes: [],
    ingressos: [],
    combos: [],
    pedidos: [],
  },
};

const resources = [
  {
    key: 'generos',
    label: 'Gêneros',
    endpoint: '/genero',
    listHint: 'Cadastre gêneros para vincular aos filmes.',
    columns: [
      { header: 'ID', cell: (g) => g.id },
      { header: 'Nome', cell: (g) => g.nome },
    ],
    create: {
      title: 'Novo gênero',
      fields: [{ name: 'nome', label: 'Nome', type: 'text', placeholder: 'Ação' }],
      toBody: (values) => ({ nome: values.nome.trim() }),
    },
  },
  {
    key: 'filmes',
    label: 'Filmes',
    endpoint: '/filme',
    listHint: 'Filmes com gênero, duração e classificação etária.',
    columns: [
      { header: 'ID', cell: (f) => f.id },
      { header: 'Título', cell: (f) => f.titulo },
      { header: 'Gênero', cell: (f) => (f.genero ? f.genero.nome : f.generoId) },
      { header: 'Duração', cell: (f) => `${f.duracao} min` },
      { header: 'Classificação', cell: (f) => `${f.classificacaoEtaria}+` },
    ],
    create: {
      title: 'Novo filme',
      fields: [
        { name: 'titulo', label: 'Título', type: 'text', placeholder: 'Vingadores: Ultimato' },
        { name: 'generoId', label: 'Gênero', type: 'select', source: 'generos', optionLabel: (g) => `${g.nome} (ID ${g.id})`, optionValue: (g) => g.id },
        { name: 'duracao', label: 'Duração (min)', type: 'number', min: 1, placeholder: '120' },
        { name: 'classificacaoEtaria', label: 'Classificação etária', type: 'number', min: 0, placeholder: '12' },
      ],
      toBody: (values) => ({
        titulo: values.titulo.trim(),
        generoId: toNumber(values.generoId),
        duracao: toNumber(values.duracao),
        classificacaoEtaria: toNumber(values.classificacaoEtaria),
      }),
    },
  },
  {
    key: 'salas',
    label: 'Salas',
    endpoint: '/sala',
    listHint: 'Salas físicas do cinema (capacidade limita venda de ingressos).',
    columns: [
      { header: 'ID', cell: (s) => s.id },
      { header: 'Número', cell: (s) => s.numero },
      { header: 'Capacidade', cell: (s) => s.capacidade },
    ],
    create: {
      title: 'Nova sala',
      fields: [
        { name: 'numero', label: 'Número', type: 'number', min: 1, placeholder: '1' },
        { name: 'capacidade', label: 'Capacidade', type: 'number', min: 1, placeholder: '100' },
      ],
      toBody: (values) => ({
        numero: toNumber(values.numero),
        capacidade: toNumber(values.capacidade),
      }),
    },
  },
  {
    key: 'sessoes',
    label: 'Sessões',
    endpoint: '/sessao',
    listHint: 'Agende sessões; o sistema evita sobreposição de horários na mesma sala.',
    columns: [
      { header: 'ID', cell: (s) => s.id },
      { header: 'Filme', cell: (s) => (s.filme ? s.filme.titulo : s.filmeId) },
      { header: 'Sala', cell: (s) => (s.sala ? `#${s.sala.numero}` : s.salaId) },
      { header: 'Início', cell: (s) => formatDateTime(s.dataHorario) },
      { header: 'Ingresso', cell: (s) => formatMoney(s.valorIngresso) },
    ],
    create: {
      title: 'Nova sessão',
      fields: [
        { name: 'filmeId', label: 'Filme', type: 'select', source: 'filmes', optionLabel: (f) => `${f.titulo} (ID ${f.id})`, optionValue: (f) => f.id },
        { name: 'salaId', label: 'Sala', type: 'select', source: 'salas', optionLabel: (s) => `Sala #${s.numero} (ID ${s.id})`, optionValue: (s) => s.id },
        { name: 'dataHorario', label: 'Data e hora (local)', type: 'datetime-local' },
        { name: 'valorIngresso', label: 'Valor do ingresso', type: 'number', min: 0, step: '0.01', placeholder: '30.00' },
      ],
      toBody: (values) => ({
        filmeId: toNumber(values.filmeId),
        salaId: toNumber(values.salaId),
        dataHorario: toIso(values.dataHorario),
        valorIngresso: toNumber(values.valorIngresso),
      }),
    },
  },
  {
    key: 'ingressos',
    label: 'Ingressos',
    endpoint: '/ingresso',
    listHint: 'Venda ingressos por sessão (respeita capacidade da sala).',
    columns: [
      { header: 'ID', cell: (i) => i.id },
      { header: 'Sessão', cell: (i) => (i.sessao ? `#${i.sessao.id}` : i.sessaoId) },
      { header: 'Filme', cell: (i) => (i.sessao?.filme ? i.sessao.filme.titulo : '—') },
      { header: 'Tipo', cell: (i) => i.tipo },
      { header: 'Valor pago', cell: (i) => formatMoney(i.valorPago) },
      { header: 'Pedido', cell: (i) => (i.pedidoId ? `#${i.pedidoId}` : '—') },
    ],
    create: {
      title: 'Novo ingresso',
      fields: [
        { name: 'sessaoId', label: 'Sessão', type: 'select', source: 'sessoes', optionLabel: (s) => `Sessão #${s.id} — ${s.filme?.titulo ?? ''} — Sala #${s.sala?.numero ?? ''}`, optionValue: (s) => s.id },
        { name: 'tipo', label: 'Tipo', type: 'select', options: [{ label: 'Inteira', value: 'Inteira' }, { label: 'Meia', value: 'Meia' }] },
        { name: 'valorPago', label: 'Valor pago', type: 'number', min: 0, step: '0.01', placeholder: '30.00' },
      ],
      toBody: (values) => ({
        sessaoId: toNumber(values.sessaoId),
        tipo: values.tipo,
        valorPago: toNumber(values.valorPago),
      }),
    },
  },
  {
    key: 'combos',
    label: 'Combos',
    endpoint: '/combo',
    listHint: 'Produtos da bomboniere (lanches/combos).',
    columns: [
      { header: 'ID', cell: (c) => c.id },
      { header: 'Nome', cell: (c) => c.nome },
      { header: 'Descrição', cell: (c) => c.descricao },
      { header: 'Preço', cell: (c) => formatMoney(c.preco) },
    ],
    create: {
      title: 'Novo combo',
      fields: [
        { name: 'nome', label: 'Nome', type: 'text', placeholder: 'Pipoca Grande + Refri 500ml' },
        { name: 'descricao', label: 'Descrição', type: 'textarea', placeholder: 'Acompanha M&Ms' },
        { name: 'preco', label: 'Preço', type: 'number', min: 0, step: '0.01', placeholder: '45.90' },
      ],
      toBody: (values) => ({
        nome: values.nome.trim(),
        descricao: values.descricao.trim(),
        preco: toNumber(values.preco),
      }),
    },
  },
  {
    key: 'pedidos',
    label: 'Pedidos',
    endpoint: '/pedido',
    listHint: 'Feche um pedido criando ingressos e adicionando combos.',
      columns: [
      { header: 'ID', cell: (p) => p.id },
      { header: 'Data/hora', cell: (p) => formatDateTime(p.dataHora) },
      { header: 'Total', cell: (p) => formatMoney(p.valorTotal) },
      { 
        header: 'Ingressos', 
        cell: (p) => {
          if (!p.ingressos || p.ingressos.length === 0) return '—';
          let int = 0; let meia = 0;
          p.ingressos.forEach(i => i.tipo === 'Inteira' ? int++ : meia++);
          const parts = [];
          if (int > 0) parts.push(`${int}x Inteira`);
          if (meia > 0) parts.push(`${meia}x Meia`);
          return parts.join(', ');
        }
      },
      { 
        header: 'Combos', 
        cell: (p) => {
          const combosList = p.itensCombo ? p.itensCombo.map(i => i.combo) : p.combos;
          if (!combosList || combosList.length === 0) return '—';
          
          const contagem = {};
          combosList.forEach(c => {
            if (!c) return;
            contagem[c.nome] = (contagem[c.nome] || 0) + 1;
          });
          
          return Object.entries(contagem)
            .map(([nome, qtd]) => `${qtd}x ${nome}`)
            .join(', ');
        }
      },
    ],
    create: {
      title: 'Novo pedido',
      fields: [
        {
          type: 'custom',
          render: (wrap, values) => {
            window.updatePedidoPrices = function() {
              const sessaoId = parseInt(document.getElementById('pedidoSessaoId').value, 10);
              const lblInteira = document.getElementById('lblPrecoInteira');
              const lblMeia = document.getElementById('lblPrecoMeia');
              
              if (!sessaoId) {
                lblInteira.innerText = '';
                lblMeia.innerText = '';
                return;
              }
              
              const sessao = state.caches.sessoes.find(s => s.id === sessaoId);
              if (sessao) {
                lblInteira.innerText = `(${formatMoney(sessao.valorIngresso)})`;
                lblMeia.innerText = `(${formatMoney(sessao.valorIngresso / 2)})`;
              }
            };

            wrap.innerHTML = `
              <div style="margin-bottom: 14px;">
                <label class="label">Sessão (para criar novos ingressos)</label>
                <select class="select" id="pedidoSessaoId" onchange="window.updatePedidoPrices()">
                  <option value="">Nenhuma / Apenas combos</option>
                  ${state.caches.sessoes.map((s) => `<option value="${s.id}">Sessão #${s.id} — ${escapeHtml(s.filme?.titulo || '')} — Sala #${s.sala?.numero}</option>`).join('')}
                </select>
              </div>
              <div style="display: flex; gap: 10px; margin-bottom: 14px;">
                <div style="flex: 1;">
                  <label class="label">Qtd. Inteira <span id="lblPrecoInteira" style="font-weight:600; color:#e2e8f0; font-size:12px;"></span></label>
                  <input type="number" class="input" id="pedidoQtdInteira" min="0" value="0" />
                </div>
                <div style="flex: 1;">
                  <label class="label">Qtd. Meia <span id="lblPrecoMeia" style="font-weight:600; color:#e2e8f0; font-size:12px;"></span></label>
                  <input type="number" class="input" id="pedidoQtdMeia" min="0" value="0" />
                </div>
              </div>
              <div style="margin-bottom: 14px;">
                <label class="label">Combos (Informe a quantidade desejada)</label>
                <div id="pedidoCombosList" style="display: flex; flex-direction: column; gap: 8px; margin-top: 8px; background: rgba(15,23,42,0.5); padding: 10px; border-radius: 8px; border: 1px solid rgba(148,163,184,0.15); max-height: 180px; overflow-y: auto;">
                  ${state.caches.combos.length === 0 ? '<span class="muted" style="font-size: 13px;">Nenhum combo cadastrado.</span>' : ''}
                  ${state.caches.combos.map((c) => `
                    <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; color: rgba(226,232,240,0.9); font-size: 13px;">
                      <span>${escapeHtml(c.nome)} <strong style="color: #e2e8f0; font-weight: 600;">(${formatMoney(c.preco)})</strong></span>
                      <input type="number" class="pedido-combo-qtd input" data-combo-id="${c.id}" min="0" value="0" style="width: 70px; padding: 4px; text-align: center;" />
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
            
            // Collect getters in values object
            values.customPedido = {
              get sessaoId() { return document.getElementById('pedidoSessaoId').value; },
              get qtdInteira() { return document.getElementById('pedidoQtdInteira').value; },
              get qtdMeia() { return document.getElementById('pedidoQtdMeia').value; },
              get combosIds() { 
                const ids = [];
                document.querySelectorAll('.pedido-combo-qtd').forEach(input => {
                  const qty = parseInt(input.value, 10) || 0;
                  const comboId = input.getAttribute('data-combo-id');
                  for (let i = 0; i < qty; i++) {
                    ids.push(comboId);
                  }
                });
                return ids;
              },
              reset() {
                document.getElementById('pedidoSessaoId').value = '';
                document.getElementById('pedidoQtdInteira').value = '0';
                document.getElementById('pedidoQtdMeia').value = '0';
                document.querySelectorAll('.pedido-combo-qtd').forEach(input => input.value = '0');
              }
            };
          }
        }
      ],
      customSubmit: async (values) => {
        const p = values.customPedido;
        const sessaoId = toNumber(p.sessaoId);
        const qtdInteira = toNumber(p.qtdInteira) || 0;
        const qtdMeia = toNumber(p.qtdMeia) || 0;
        const combosIds = p.combosIds.map(toNumber);

        if ((qtdInteira > 0 || qtdMeia > 0) && !sessaoId) {
          throw new Error('Selecione uma sessão para emitir os ingressos.');
        }

        const ingressosIds = [];

        if (sessaoId) {
          const sessao = state.caches.sessoes.find(s => s.id === sessaoId);
          if (sessao) {
            for (let i = 0; i < qtdInteira; i++) {
              const res = await apiPost('/ingresso', { sessaoId, tipo: 'Inteira', valorPago: sessao.valorIngresso });
              ingressosIds.push(res.id);
            }
            for (let i = 0; i < qtdMeia; i++) {
              const res = await apiPost('/ingresso', { sessaoId, tipo: 'Meia', valorPago: sessao.valorIngresso / 2 });
              ingressosIds.push(res.id);
            }
          }
        }

        if (ingressosIds.length === 0 && combosIds.length === 0) {
          throw new Error('Selecione pelo menos um ingresso ou combo para o pedido.');
        }

        p.reset(); // clear form

        return { ingressosIds, combosIds };
      },
    },
  },
];

const els = {
  cards: document.getElementById('cards'),
  tabs: document.getElementById('tabs'),
  panel: document.getElementById('panel'),
  toast: document.getElementById('toast'),
  btnRecarregar: document.getElementById('btnRecarregar'),
};

els.btnRecarregar.addEventListener('click', async () => {
  await refreshAll();
});

init().catch((err) => {
  toast('Erro ao iniciar o painel.', 'err', err?.message ?? String(err));
});

async function init() {
  renderTabs();
  await refreshAll();
  selectTab(state.active);
}

function renderTabs() {
  els.tabs.innerHTML = '';
  for (const r of resources) {
    const btn = document.createElement('button');
    btn.className = 'tab';
    btn.type = 'button';
    btn.textContent = r.label;
    btn.setAttribute('aria-selected', r.key === state.active ? 'true' : 'false');
    btn.addEventListener('click', () => selectTab(r.key));
    els.tabs.appendChild(btn);
  }
}

function selectTab(key) {
  state.active = key;
  for (const btn of els.tabs.querySelectorAll('.tab')) {
    btn.setAttribute('aria-selected', btn.textContent === resources.find((r) => r.key === key)?.label ? 'true' : 'false');
  }
  renderActivePanel();
}

async function refreshAll() {
  toast('Atualizando dados...', 'ok');
  await warmUpCaches();
  await Promise.allSettled(resources.map((r) => refreshResource(r.key)));
  renderCards();
  renderActivePanel();
  toast('Dados atualizados.', 'ok');
}

async function warmUpCaches() {
  await Promise.allSettled([refreshResource('generos'), refreshResource('filmes'), refreshResource('salas'), refreshResource('sessoes')]);
}

async function refreshResource(key) {
  const r = resources.find((x) => x.key === key);
  if (!r) return;
  const data = await apiGet(r.endpoint);
  state.caches[key] = Array.isArray(data) ? data : [];
}

function renderCards() {
  const items = [
    { label: 'Gêneros', value: state.caches.generos.length },
    { label: 'Filmes', value: state.caches.filmes.length },
    { label: 'Salas', value: state.caches.salas.length },
    { label: 'Sessões', value: state.caches.sessoes.length },
    { label: 'Ingressos', value: state.caches.ingressos.length },
    { label: 'Combos', value: state.caches.combos.length },
    { label: 'Pedidos', value: state.caches.pedidos.length },
  ];

  els.cards.innerHTML = '';
  for (const item of items) {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<p class="card__title">${escapeHtml(item.label)}</p><p class="card__value">${escapeHtml(String(item.value))}</p>`;
    els.cards.appendChild(card);
  }
}

function renderActivePanel() {
  const r = resources.find((x) => x.key === state.active);
  if (!r) return;

  els.panel.innerHTML = '';

  const header = document.createElement('div');
  header.className = 'panel__header';

  const left = document.createElement('div');
  left.innerHTML = `<h2 class="panel__title">${escapeHtml(r.label)}</h2><p class="panel__hint">${escapeHtml(r.listHint)}</p>`;

  const right = document.createElement('div');
  right.className = 'actions';

  const btnAtualizar = document.createElement('button');
  btnAtualizar.type = 'button';
  btnAtualizar.className = 'btn btn--secondary';
  btnAtualizar.textContent = 'Atualizar lista';
  btnAtualizar.addEventListener('click', async () => {
    try {
      await refreshResource(r.key);
      renderCards();
      renderActivePanel();
      toast('Lista atualizada.', 'ok');
    } catch (e) {
      toast('Erro ao atualizar lista.', 'err', e?.message ?? String(e));
    }
  });

  right.appendChild(btnAtualizar);
  header.appendChild(left);
  header.appendChild(right);
  els.panel.appendChild(header);

  const grid = document.createElement('div');
  grid.className = 'grid';

  const boxCreate = document.createElement('div');
  boxCreate.className = 'box';
  boxCreate.appendChild(renderCreateBox(r));

  const boxList = document.createElement('div');
  boxList.className = 'box';
  boxList.appendChild(renderListBox(r));

  grid.appendChild(boxCreate);
  grid.appendChild(boxList);
  els.panel.appendChild(grid);
}

function renderCreateBox(resource) {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `<h3 class="box__title">${escapeHtml(resource.create.title)}</h3>`;

  const form = document.createElement('form');
  form.className = 'form';

  const values = {};
  for (const field of resource.create.fields) {
    const fieldEl = renderField(field, values);
    form.appendChild(fieldEl);
  }

  const actions = document.createElement('div');
  actions.className = 'actions';

  const btn = document.createElement('button');
  btn.type = 'submit';
  btn.className = 'btn btn--primary';
  btn.textContent = 'Salvar';

  const btnLimpar = document.createElement('button');
  btnLimpar.type = 'button';
  btnLimpar.className = 'btn';
  btnLimpar.textContent = 'Limpar';
  btnLimpar.addEventListener('click', () => {
    for (const [k, v] of Object.entries(values)) {
      if (v && typeof v === 'object' && 'value' in v) v.value = '';
    }
  });

  actions.appendChild(btn);
  actions.appendChild(btnLimpar);
  form.appendChild(actions);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      let payload;
      if (resource.create.customSubmit) {
        payload = await resource.create.customSubmit(values);
      } else {
        payload = resource.create.toBody(
          Object.fromEntries(
            Object.entries(values).map(([k, el]) => [k, el.value]),
          ),
        );
      }

      if (payload) {
        await apiPost(resource.endpoint, payload);
      }
      toast(`${resource.label}: cadastrado com sucesso.`, 'ok');
      await refreshAll();
    } catch (err) {
      toast('Não foi possível salvar.', 'err', formatApiError(err));
    }
  });

  wrapper.appendChild(form);
  return wrapper;
}

function renderField(field, values) {
  const wrap = document.createElement('div');
  wrap.className = 'field';

  if (field.type === 'custom') {
    field.render(wrap, values);
    return wrap;
  }

  const label = document.createElement('label');
  label.className = 'label';
  label.textContent = field.label;
  wrap.appendChild(label);

  let input;

  if (field.type === 'textarea') {
    input = document.createElement('textarea');
    input.className = 'textarea';
    if (field.placeholder) input.placeholder = field.placeholder;
  } else if (field.type === 'select') {
    input = document.createElement('select');
    input.className = 'select';
    const placeholderOption = document.createElement('option');
    placeholderOption.value = '';
    placeholderOption.textContent = 'Selecione...';
    input.appendChild(placeholderOption);

    if (field.options) {
      for (const opt of field.options) {
        const o = document.createElement('option');
        o.value = String(opt.value);
        o.textContent = opt.label;
        input.appendChild(o);
      }
    } else if (field.source) {
      const items = state.caches[field.source] ?? [];
      for (const item of items) {
        const o = document.createElement('option');
        o.value = String(field.optionValue(item));
        o.textContent = field.optionLabel(item);
        input.appendChild(o);
      }
    }
  } else {
    input = document.createElement('input');
    input.className = 'input';
    input.type = field.type;
    if (field.placeholder) input.placeholder = field.placeholder;
    if (field.min !== undefined) input.min = String(field.min);
    if (field.step !== undefined) input.step = String(field.step);
  }

  values[field.name] = input;
  wrap.appendChild(input);
  return wrap;
}

function renderListBox(resource) {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `<h3 class="box__title">Lista</h3>`;

  const list = state.caches[resource.key] ?? [];
  if (!Array.isArray(list) || list.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'Nenhum registro encontrado.';
    wrapper.appendChild(empty);
    return wrapper;
  }

  const table = document.createElement('table');
  table.className = 'table';

  const thead = document.createElement('thead');
  const trh = document.createElement('tr');
  for (const col of resource.columns) {
    const th = document.createElement('th');
    th.textContent = col.header;
    trh.appendChild(th);
  }
  thead.appendChild(trh);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  for (const row of list) {
    const tr = document.createElement('tr');
    for (const col of resource.columns) {
      const td = document.createElement('td');
      const value = col.cell(row);
      td.innerHTML = `<span>${escapeHtml(value === null || value === undefined ? '—' : String(value))}</span>`;
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  wrapper.appendChild(table);
  return wrapper;
}

async function apiGet(path) {
  const res = await fetch(path, { headers: { Accept: 'application/json' } });
  const body = await safeJson(res);
  if (!res.ok) throw apiError(res.status, body);
  return body;
}

async function apiPost(path, payload) {
  const res = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await safeJson(res);
  if (!res.ok) throw apiError(res.status, body);
  return body;
}

function apiError(status, body) {
  const err = new Error('Erro na API');
  err.status = status;
  err.body = body;
  return err;
}

async function safeJson(res) {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

function toast(message, kind, detail) {
  const msg = detail ? `${message} ${detail}` : message;
  els.toast.className = `toast toast--visible`;
  const badgeClass = kind === 'err' ? 'badge badge--err' : 'badge badge--ok';
  const badgeText = kind === 'err' ? 'Erro' : 'OK';
  els.toast.innerHTML = `<span class="toast__msg">${escapeHtml(msg)}</span><span class="toast__meta"><span class="${badgeClass}">${badgeText}</span><button class="btn" type="button" id="toastClose">Fechar</button></span>`;
  const closeBtn = document.getElementById('toastClose');
  closeBtn.addEventListener('click', () => {
    els.toast.className = 'toast';
    els.toast.innerHTML = '';
  });
  window.clearTimeout(toast._t);
  toast._t = window.setTimeout(() => {
    els.toast.className = 'toast';
    els.toast.innerHTML = '';
  }, 5000);
}

function formatApiError(err) {
  const status = err?.status;
  const body = err?.body;
  const message = body?.message;

  if (Array.isArray(message)) return `${status ?? ''} ${message.join(' | ')}`.trim();
  if (typeof message === 'string') return `${status ?? ''} ${message}`.trim();
  if (typeof body === 'string') return `${status ?? ''} ${body}`.trim();
  if (status) return `HTTP ${status}`;
  return err?.message ?? String(err);
}

function toNumber(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return n;
}

function toIso(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString();
}

function parseIds(value) {
  const parts = String(value ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  const nums = parts.map((p) => Number(p)).filter((n) => Number.isFinite(n) && n >= 1);
  return nums;
}

function formatDateTime(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString('pt-BR');
}

function formatMoney(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function formatIds(items) {
  if (!Array.isArray(items) || items.length === 0) return '—';
  return items.map((x) => `#${x.id}`).join(', ');
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
