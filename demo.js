const periods = {
  sep: {name:'September', short:'Sep', rows:[
    [3,'Office cleaning','Service income',120000],
    [9,'Cleaning supplies','Supplies',-26000],
    [16,'Move-out deep clean','Service income',105000],
    [23,'Cleaning team wages','Labour',-52000],
  ]},
  oct: {name:'October', short:'Oct', rows:[
    [4,'Office cleaning','Service income',135000],
    [8,'Cleaning supplies','Supplies',-48000],
    [17,'Residential deep clean','Service income',95000],
    [24,'Office cleaning','Service income',90000],
    [27,'Cleaning team wages','Labour',-55000],
  ]},
  nov: {name:'November', short:'Nov', rows:[
    [5,'Office cleaning','Service income',125000],
    [10,'Cleaning supplies','Supplies',-37000],
    [13,'Office cleaning deposit','Invoice CD-001',95000],
    [20,'Cleaning team wages','Labour',-75000],
    [23,'Monthly cleaning service','Service income',150000],
  ]},
};
const get = (id) => document.getElementById(id);
const month = get('cash-month');
const button = get('sample-payment');
const status = get('payment-status');
const number = new Intl.NumberFormat('en-NG');
const money = (n) => (n < 0 ? '−' : '') + '₦' + number.format(Math.abs(n));
let paid = false;

function render(){
  const selected = periods[month.value];
  const november = month.value === 'nov';
  const rows = [...selected.rows];
  if(november && paid) rows.push([27,'Final invoice payment','Invoice CD-001',55000]);
  let incoming = 0, outgoing = 0;
  const ledger = document.createDocumentFragment();
  for(const [day, label, category, amount] of rows){
    if(amount > 0) incoming += amount; else outgoing -= amount;
    const tr = document.createElement('tr'), date = document.createElement('td');
    date.textContent = String(day).padStart(2,'0') + ' ' + selected.short;
    const title = document.createElement('th');
    title.scope = 'row'; title.textContent = label;
    const detail = document.createElement('span');
    detail.textContent = category; title.append(detail);
    const value = document.createElement('td');
    value.textContent = (amount > 0 ? '+' : '') + money(amount);
    tr.append(date, title, value); ledger.append(tr);
  }
  get('transactions').replaceChildren(ledger);
  get('ledger-title').textContent = selected.name + ' transactions';
  get('row-count').textContent = rows.length + ' entries';
  get('receipts').textContent = money(incoming);
  get('outflows').textContent = money(outgoing);
  get('net').textContent = money(incoming - outgoing);
  get('invoice-detail').hidden = !november;
  get('invoice-empty').hidden = november;
  get('invoice-ref').textContent = november ? 'CD-001 · November' : selected.name + ' 2026';
  get('invoice-paid').textContent = money(paid ? 150000 : 95000);
  get('invoice-due').textContent = money(paid ? 0 : 55000);
  button.textContent = paid ? 'Reset sample payment' : 'Record sample payment';
}
month.addEventListener('change', () => { status.textContent = ''; render(); });
button.addEventListener('click', () => {
  if(month.value !== 'nov') return;
  paid = !paid; render();
  status.textContent = paid ? '₦55,000 added to November. Invoice CD-001 is paid in full.' : 'Sample payment removed. November has been reset.';
});
render();
