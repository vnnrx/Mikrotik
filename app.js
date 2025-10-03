// Navegação lateral
document.querySelectorAll('.nav-link').forEach(link=>{
  link.addEventListener('click', (e)=>{
    e.preventDefault();
    document.querySelectorAll('.nav-link').forEach(l=>l.classList.remove('active'));
    link.classList.add('active');
    const target = link.getAttribute('data-target');
    document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active-panel'));
    document.getElementById(target).classList.add('active-panel');
  });
});

// Copiar botão (dinâmico)
document.querySelectorAll('button[data-copy]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const id = btn.getAttribute('data-copy');
    const txt = document.getElementById(id).innerText;
    navigator.clipboard.writeText(txt).then(()=>{
      btn.innerText = 'Copiado!';
      setTimeout(()=> btn.innerText = 'Copiar comando',1500);
    });
  });
});
// copiar static
document.querySelectorAll('button[data-copy-static]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const txt = btn.getAttribute('data-copy-static');
    navigator.clipboard.writeText(txt).then(()=>{
      btn.innerText = 'Copiado!';
      setTimeout(()=> btn.innerText = 'Copiar DNS',1500);
    });
  });
});

// Firewall, SNMP copy
document.getElementById('fw_box') && document.querySelector('button[data-copy="fw_box"]').addEventListener('click', ()=>{
  navigator.clipboard.writeText(document.getElementById('fw_box').innerText).then(()=>{
    document.querySelector('button[data-copy="fw_box"]').innerText='Copiado!';
    setTimeout(()=> document.querySelector('button[data-copy="fw_box"]').innerText='Copiar Firewall',1500);
  });
});

document.getElementById('snmp_box') && document.querySelector('button[data-copy="snmp_box"]').addEventListener('click', ()=>{
  navigator.clipboard.writeText(document.getElementById('snmp_box').innerText).then(()=>{
    document.querySelector('button[data-copy="snmp_box"]').innerText='Copiado!';
    setTimeout(()=> document.querySelector('button[data-copy="snmp_box"]').innerText='Copiar SNMP',1500);
  });
});

// VLAN geração
document.getElementById('gen_vlan').addEventListener('click', ()=>{
  const name = document.getElementById('vlan_name').value.trim();
  const id = document.getElementById('vlan_id').value.trim();
  const iface = document.getElementById('vlan_iface').value.trim() || 'ether1';
  if(!id){ alert('Informe o VLAN ID'); return; }
  const vlanName = name || `${iface}.${id}`;
  const cmd = `/interface vlan add name=${vlanName} vlan-id=${id} interface=${iface}`;
  document.getElementById('out_vlan').innerText = cmd;
});

// PPPoE geração
document.getElementById('gen_pppoe').addEventListener('click', ()=>{
  const name = document.getElementById('pp_name').value.trim() || 'pppoe-out1';
  const iface = document.getElementById('pp_iface').value.trim() || 'ether1';
  const user = document.getElementById('pp_user').value.trim();
  const pass = document.getElementById('pp_pass').value.trim();
  const route = document.getElementById('pp_route').value === 'yes' ? 'add-default-route=yes' : 'add-default-route=no';
  if(!user || !pass){ alert('Preencha usuário e senha do PPPoE'); return; }
  const cmd = `/interface pppoe-client add name=${name} interface=${iface} user=${user} password=${pass} ${route}`;
  document.getElementById('out_pppoe').innerText = cmd;
});

// IDENTITY geração
document.getElementById('gen_id').addEventListener('click', ()=>{
  const code = document.getElementById('id_code').value.trim();
  const host = document.getElementById('id_host').value.trim();
  const tag = document.getElementById('id_tag').value.trim();
  const local = document.getElementById('id_local').value.trim();
  const setIdentity = document.getElementById('id_set').value === 'yes';
  if(!code || !host || !tag || !local){ alert('Preencha todos os campos de identificação'); return; }
  const name = `${code}-${host}-${tag}-${local}`.replace(/\s+/g,' ');
  let cmd = `/system identity set name=\"${name}\"`;
  if(!setIdentity) cmd = `# Gerado: ${name}`;
  document.getElementById('out_id').innerText = cmd;
});

// Notas save/load
const notesArea = document.getElementById('notes_area');
const saveNotesBtn = document.getElementById('save_notes');
const NOTES_KEY = 'mikrohelper_notes_v1';
notesArea.value = localStorage.getItem(NOTES_KEY) || '';
saveNotesBtn.addEventListener('click', ()=>{
  localStorage.setItem(NOTES_KEY, notesArea.value);
  saveNotesBtn.innerText = 'Salvo!';
  setTimeout(()=> saveNotesBtn.innerText = 'Salvar notas', 1200);
});

// copy helpers for other buttons
document.querySelectorAll('button[data-copy]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const id = btn.getAttribute('data-copy');
    navigator.clipboard.writeText(document.getElementById(id).innerText);
  });
});