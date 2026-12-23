const demoAccounts = {
  '123456789012': {
    holder: 'Alex Morgan',
    balance: 1500,
    transactions: []
  },
  '453298765432': {
    holder: 'Priya Sharma',
    balance: 5000,
    transactions: []
  },
  '601100001111': {
    holder: 'Jordan Lee',
    balance: 250,
    transactions: []
  }
};

let currentCard = null;
let currentScreen = 'login';

const screens = {
  login: document.getElementById('screen-login'),
  menu: document.getElementById('screen-menu'),
  withdraw: document.getElementById('screen-withdraw'),
  balance: document.getElementById('screen-balance'),
  success: document.getElementById('screen-success'),
  history: document.getElementById('screen-history'),
  exit: document.getElementById('screen-exit')
};

const atmInput = document.getElementById('atm-number-input');
const loginError = document.getElementById('login-error');
const withdrawInput = document.getElementById('withdraw-input');
const withdrawError = document.getElementById('withdraw-error');

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

function formatCardDisplay(digits) {
  return digits.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
}

function maskCard(digits) {
  const clean = digits.replace(/\D/g, '');
  const last4 = clean.slice(-4);
  return `•••• •••• ${last4}`;
}

function generateTxnId() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `TXN-${num}`;
}

function formatNow() {
  return new Date().toLocaleString([], {
    dateStyle: 'medium',
    timeStyle: 'short'
  });
}

function showError(el, msg) {
  el.textContent = msg;
  el.classList.remove('hidden');
}

function clearError(el) {
  el.textContent = '';
  el.classList.add('hidden');
}

function showScreen(name) {
  currentScreen = name;
  Object.entries(screens).forEach(([key, el]) => {
    el.classList.toggle('active', key === name);
  });

  clearError(loginError);
  clearError(withdrawError);

  if (name === 'login') {
    atmInput.focus();
  } else if (name === 'withdraw') {
    withdrawInput.value = '';
    document.getElementById('withdraw-available').textContent = formatCurrency(getAccount().balance);
    withdrawInput.focus();
  } else if (name === 'balance') {
    document.getElementById('balance-card-mask').textContent = maskCard(currentCard);
    document.getElementById('balance-amount').textContent = formatCurrency(getAccount().balance);
  } else if (name === 'history') {
    renderHistory();
  }
}

function getAccount() {
  return demoAccounts[currentCard];
}

function handleLogin() {
  const raw = atmInput.value.replace(/\D/g, '');
  if (raw.length < 8 || raw.length > 16) {
    showError(loginError, 'Please enter a valid ATM number (8 to 16 digits).');
    atmInput.focus();
    return;
  }

  if (!demoAccounts[raw]) {
    demoAccounts[raw] = {
      holder: 'Valued Customer',
      balance: 1000,
      transactions: []
    };
  }

  currentCard = raw;
  const account = getAccount();
  document.getElementById('menu-card-mask').textContent = maskCard(currentCard);
  document.getElementById('menu-holder-name').textContent = account.holder;
  showScreen('menu');
}

function processWithdrawal(amount) {
  const account = getAccount();
  const value = Number(amount);

  if (!Number.isFinite(value) || value <= 0) {
    showError(withdrawError, 'Please enter a valid positive amount.');
    return;
  }

  if (!Number.isInteger(value)) {
    showError(withdrawError, 'Please enter a whole dollar amount.');
    return;
  }

  if (value > account.balance) {
    showError(
      withdrawError,
      `Insufficient balance. Your available balance is ${formatCurrency(account.balance)}.`
    );
    return;
  }

  account.balance -= value;
  const txn = {
    id: generateTxnId(),
    type: 'Cash Withdrawal',
    amount: value,
    balanceAfter: account.balance,
    time: formatNow()
  };
  account.transactions.unshift(txn);

  document.getElementById('receipt-id').textContent = txn.id;
  document.getElementById('receipt-type').textContent = txn.type;
  document.getElementById('receipt-amount').textContent = formatCurrency(txn.amount);
  document.getElementById('receipt-balance').textContent = formatCurrency(txn.balanceAfter);
  document.getElementById('receipt-time').textContent = txn.time;
  document.getElementById('success-subtitle').textContent =
    `Successfully withdrew ${formatCurrency(txn.amount)}. Please collect your cash.`;

  showScreen('success');
}

function renderHistory() {
  const list = document.getElementById('history-list');
  document.getElementById('history-card-mask').textContent = maskCard(currentCard);
  const transactions = getAccount().transactions;

  if (transactions.length === 0) {
    list.innerHTML = '<div class="empty-state">No successful transactions in this session yet.</div>';
    return;
  }

  list.innerHTML = transactions
    .map(
      (txn) => `
      <div class="history-item">
        <div class="history-meta">
          <strong>${txn.type} (${txn.id})</strong>
          <span>${txn.time} • Balance after: ${formatCurrency(txn.balanceAfter)}</span>
        </div>
        <div class="history-amount">-${formatCurrency(txn.amount)}</div>
      </div>`
    )
    .join('');
}

function exitSession() {
  currentCard = null;
  atmInput.value = '';
  withdrawInput.value = '';
  showScreen('exit');
}

function quitApp() {
  if (window.atmAPI && typeof window.atmAPI.quit === 'function') {
    window.atmAPI.quit();
  } else {
    window.close();
  }
}

// Formatting inputs
atmInput.addEventListener('input', () => {
  const digits = atmInput.value.replace(/\D/g, '').slice(0, 16);
  atmInput.value = formatCardDisplay(digits);
  clearError(loginError);
});

withdrawInput.addEventListener('input', () => {
  withdrawInput.value = withdrawInput.value.replace(/\D/g, '').slice(0, 6);
  clearError(withdrawError);
});

// Keyboard Enter support
atmInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleLogin();
});

withdrawInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') processWithdrawal(withdrawInput.value);
});

// Demo card chips
document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    atmInput.value = formatCardDisplay(chip.dataset.card);
    clearError(loginError);
    atmInput.focus();
  });
});

// Quick withdrawal buttons
document.querySelectorAll('.btn-quick').forEach((btn) => {
  btn.addEventListener('click', () => {
    processWithdrawal(btn.dataset.amount);
  });
});

// Screen buttons
document.getElementById('btn-login-enter').addEventListener('click', handleLogin);
document.getElementById('btn-login-exit').addEventListener('click', quitApp);

document.getElementById('btn-go-withdraw').addEventListener('click', () => showScreen('withdraw'));
document.getElementById('btn-go-balance').addEventListener('click', () => showScreen('balance'));
document.getElementById('btn-go-history').addEventListener('click', () => showScreen('history'));
document.getElementById('btn-menu-exit').addEventListener('click', exitSession);

document.getElementById('btn-withdraw-confirm').addEventListener('click', () => {
  processWithdrawal(withdrawInput.value);
});
document.getElementById('btn-withdraw-back').addEventListener('click', () => showScreen('menu'));

document.getElementById('btn-balance-continue').addEventListener('click', () => showScreen('menu'));
document.getElementById('btn-balance-exit').addEventListener('click', exitSession);

document.getElementById('btn-success-continue').addEventListener('click', () => showScreen('menu'));
document.getElementById('btn-success-exit').addEventListener('click', exitSession);

document.getElementById('btn-history-continue').addEventListener('click', () => showScreen('menu'));
document.getElementById('btn-history-exit').addEventListener('click', exitSession);

document.getElementById('btn-restart').addEventListener('click', () => showScreen('login'));
document.getElementById('btn-close-app').addEventListener('click', quitApp);

// On-screen keypad
document.querySelectorAll('.key').forEach((btn) => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.key;
    let target = null;

    if (currentScreen === 'login') target = atmInput;
    else if (currentScreen === 'withdraw') target = withdrawInput;
    else return;

    if (key === 'CLEAR') {
      target.value = '';
    } else if (key === 'BACK') {
      const digits = target.value.replace(/\D/g, '').slice(0, -1);
      target.value = target === atmInput ? formatCardDisplay(digits) : digits;
    } else {
      const maxLen = target === atmInput ? 16 : 6;
      const digits = (target.value.replace(/\D/g, '') + key).slice(0, maxLen);
      target.value = target === atmInput ? formatCardDisplay(digits) : digits;
    }

    clearError(loginError);
    clearError(withdrawError);
    target.focus();
  });
});

document.getElementById('keypad-enter').addEventListener('click', () => {
  if (currentScreen === 'login') handleLogin();
  else if (currentScreen === 'withdraw') processWithdrawal(withdrawInput.value);
  else if (currentScreen === 'balance' || currentScreen === 'success' || currentScreen === 'history') {
    showScreen('menu');
  } else if (currentScreen === 'exit') {
    showScreen('login');
  }
});

// Live clock
function updateClock() {
  const el = document.getElementById('clock');
  el.textContent = new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  });
}

updateClock();
setInterval(updateClock, 1000 * 30);
atmInput.focus();
