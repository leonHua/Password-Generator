export function initApp(): void {
  const app = document.getElementById('app');

  if (!app) {
    console.error('App element not found');
    return;
  }

  app.innerHTML = `
    <div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div class="w-full max-w-md">
        <!-- Header -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl mb-4 shadow-lg shadow-purple-500/30">
            <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path>
            </svg>
          </div>
          <h1 class="text-3xl font-bold text-white mb-2">安全密码生成器</h1>
          <p class="text-gray-400 text-sm">生成强大的随机密码，保护您的账户安全V2.0</p>
        </div>

        <!-- Main Card -->
        <div class="bg-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-2xl border border-white/20">
          <!-- Password Display -->
          <div class="mb-6">
            <label class="block text-gray-300 text-sm font-medium mb-2">生成的密码</label>
            <div class="relative">
              <input 
                type="text" 
                id="passwordOutput" 
                readonly 
                class="w-full bg-slate-800/50 text-white px-4 py-3 pr-12 rounded-lg border border-slate-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none font-mono text-lg tracking-wide"
                placeholder="点击生成按钮..."
              >
              <button 
                id="copyBtn"
                class="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-white transition-colors rounded-md hover:bg-slate-700/50"
                title="复制密码"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                </svg>
              </button>
            </div>
            
            <!-- Strength Indicator -->
            <div class="mt-3">
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs text-gray-400">密码强度</span>
                <span id="strengthLabel" class="text-xs font-medium text-gray-400">-</span>
              </div>
              <div class="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div id="strengthBar" class="h-full transition-all duration-300 rounded-full" style="width: 0%"></div>
              </div>
            </div>
          </div>

          <!-- Length Slider -->
          <div class="mb-6">
            <div class="flex items-center justify-between mb-2">
              <label class="text-gray-300 text-sm font-medium">密码长度</label>
              <span id="lengthValue" class="text-purple-400 font-mono text-sm bg-slate-800/50 px-2 py-1 rounded">16</span>
            </div>
            <input 
              type="range" 
              id="lengthSlider" 
              min="4" 
              max="64" 
              value="16"
              class="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
            >
            <div class="flex justify-between text-xs text-gray-500 mt-1">
              <span>4</span>
              <span>64</span>
            </div>
          </div>

          <!-- Character Types -->
          <div class="mb-6">
            <label class="block text-gray-300 text-sm font-medium mb-3">字符类型</label>
            <div class="grid grid-cols-2 gap-3">
              <label class="flex items-center space-x-3 bg-slate-800/50 p-3 rounded-lg cursor-pointer hover:bg-slate-800/70 transition-colors border border-slate-700/50">
                <input type="checkbox" id="uppercase" checked class="w-4 h-4 rounded border-gray-600 text-purple-500 focus:ring-purple-500 focus:ring-offset-0 bg-slate-700">
                <span class="text-gray-300 text-sm">大写字母 A-Z</span>
              </label>
              <label class="flex items-center space-x-3 bg-slate-800/50 p-3 rounded-lg cursor-pointer hover:bg-slate-800/70 transition-colors border border-slate-700/50">
                <input type="checkbox" id="lowercase" checked class="w-4 h-4 rounded border-gray-600 text-purple-500 focus:ring-purple-500 focus:ring-offset-0 bg-slate-700">
                <span class="text-gray-300 text-sm">小写字母 a-z</span>
              </label>
              <label class="flex items-center space-x-3 bg-slate-800/50 p-3 rounded-lg cursor-pointer hover:bg-slate-800/70 transition-colors border border-slate-700/50">
                <input type="checkbox" id="numbers" checked class="w-4 h-4 rounded border-gray-600 text-purple-500 focus:ring-purple-500 focus:ring-offset-0 bg-slate-700">
                <span class="text-gray-300 text-sm">数字 0-9</span>
              </label>
              <label class="flex items-center space-x-3 bg-slate-800/50 p-3 rounded-lg cursor-pointer hover:bg-slate-800/70 transition-colors border border-slate-700/50">
                <input type="checkbox" id="symbols" checked class="w-4 h-4 rounded border-gray-600 text-purple-500 focus:ring-purple-500 focus:ring-offset-0 bg-slate-700">
                <span class="text-gray-300 text-sm">特殊字符 !@#</span>
              </label>
            </div>
          </div>

          <!-- Generate Button -->
          <button 
            id="generateBtn"
            class="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/40 active:scale-[0.98] flex items-center justify-center space-x-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
            <span>生成密码</span>
          </button>
        </div>

        <!-- Tips -->
        <div class="mt-6 bg-slate-800/30 rounded-lg p-4 border border-slate-700/50">
          <h3 class="text-white text-sm font-medium mb-2 flex items-center">
            <svg class="w-4 h-4 mr-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
            </svg>
            安全提示
          </h3>
          <ul class="text-gray-400 text-xs space-y-1">
            <li>• 建议使用 16 位以上的密码</li>
            <li>• 包含多种字符类型可提高安全性</li>
            <li>• 每个账户使用不同的密码</li>
          </ul>
        </div>

        <!-- Footer -->
        <div class="text-center mt-6 text-gray-500 text-xs">
          <p>您的密码仅在本地生成，不会传输到服务器</p>
        </div>
      </div>
    </div>

    <!-- Toast Notification -->
    <div id="toast" class="fixed top-4 right-4 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg transform translate-x-full transition-transform duration-300 flex items-center space-x-2">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
      </svg>
      <span>已复制到剪贴板</span>
    </div>

    <style>
      .slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: linear-gradient(135deg, #a855f7, #ec4899);
        cursor: pointer;
        box-shadow: 0 0 10px rgba(168, 85, 247, 0.5);
      }

      .slider::-moz-range-thumb {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: linear-gradient(135deg, #a855f7, #ec4899);
        cursor: pointer;
        border: none;
        box-shadow: 0 0 10px rgba(168, 85, 247, 0.5);
      }

      input[type="checkbox"] {
        cursor: pointer;
      }

      input[type="checkbox"]:checked {
        background-image: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e");
      }
    </style>
  `;

  // Get DOM elements
  const passwordOutput = document.getElementById('passwordOutput') as HTMLInputElement;
  const copyBtn = document.getElementById('copyBtn') as HTMLButtonElement;
  const lengthSlider = document.getElementById('lengthSlider') as HTMLInputElement;
  const lengthValue = document.getElementById('lengthValue') as HTMLSpanElement;
  const generateBtn = document.getElementById('generateBtn') as HTMLButtonElement;
  const uppercaseCheck = document.getElementById('uppercase') as HTMLInputElement;
  const lowercaseCheck = document.getElementById('lowercase') as HTMLInputElement;
  const numbersCheck = document.getElementById('numbers') as HTMLInputElement;
  const symbolsCheck = document.getElementById('symbols') as HTMLInputElement;
  const strengthBar = document.getElementById('strengthBar') as HTMLDivElement;
  const strengthLabel = document.getElementById('strengthLabel') as HTMLSpanElement;
  const toast = document.getElementById('toast') as HTMLDivElement;

  // Character sets
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  // Update length display
  lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
  });

  // Generate password
  function generatePassword(): string {
    const length = parseInt(lengthSlider.value);
    let chars = '';
    let password = '';

    if (uppercaseCheck.checked) chars += uppercase;
    if (lowercaseCheck.checked) chars += lowercase;
    if (numbersCheck.checked) chars += numbers;
    if (symbolsCheck.checked) chars += symbols;

    if (chars === '') {
      return '请至少选择一种字符类型';
    }

    // Ensure at least one character from each selected type
    const selectedTypes: string[] = [];
    if (uppercaseCheck.checked) selectedTypes.push(uppercase);
    if (lowercaseCheck.checked) selectedTypes.push(lowercase);
    if (numbersCheck.checked) selectedTypes.push(numbers);
    if (symbolsCheck.checked) selectedTypes.push(symbols);

    // Add one character from each selected type
    for (const type of selectedTypes) {
      password += type[Math.floor(Math.random() * type.length)];
    }

    // Fill the rest
    for (let i = password.length; i < length; i++) {
      password += chars[Math.floor(Math.random() * chars.length)];
    }

    // Shuffle password
    password = password.split('').sort(() => Math.random() - 0.5).join('');

    return password;
  }

  // Calculate password strength
  function calculateStrength(password: string): { score: number; label: string; color: string } {
    let score = 0;
    
    // Length score
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 16) score += 1;
    if (password.length >= 24) score += 1;

    // Character variety
    if (/[a-z]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^a-zA-Z0-9]/.test(password)) score += 1;

    // Determine strength
    if (score < 3) {
      return { score: 20, label: '弱', color: 'bg-red-500' };
    } else if (score < 5) {
      return { score: 40, label: '一般', color: 'bg-orange-500' };
    } else if (score < 7) {
      return { score: 60, label: '中等', color: 'bg-yellow-500' };
    } else if (score < 8) {
      return { score: 80, label: '强', color: 'bg-green-500' };
    } else {
      return { score: 100, label: '非常强', color: 'bg-emerald-500' };
    }
  }

  // Update strength indicator
  function updateStrength(password: string): void {
    const { score, label, color } = calculateStrength(password);
    strengthBar.style.width = `${score}%`;
    strengthBar.className = `h-full transition-all duration-300 rounded-full ${color}`;
    strengthLabel.textContent = label;
    strengthLabel.className = `text-xs font-medium ${
      score < 40 ? 'text-red-400' : 
      score < 60 ? 'text-orange-400' : 
      score < 80 ? 'text-yellow-400' : 
      'text-green-400'
    }`;
  }

  // Show toast notification
  function showToast(message: string): void {
    toast.querySelector('span')!.textContent = message;
    toast.classList.remove('translate-x-full');
    setTimeout(() => {
      toast.classList.add('translate-x-full');
    }, 2000);
  }

  // Copy to clipboard
  async function copyToClipboard(): Promise<void> {
    const password = passwordOutput.value;
    if (!password || password === '请至少选择一种字符类型') {
      return;
    }

    try {
      await navigator.clipboard.writeText(password);
      showToast('已复制到剪贴板');
    } catch (err) {
      // Fallback for older browsers
      passwordOutput.select();
      document.execCommand('copy');
      showToast('已复制到剪贴板');
    }
  }

  // Event listeners
  generateBtn.addEventListener('click', () => {
    const password = generatePassword();
    passwordOutput.value = password;
    updateStrength(password);
  });

  copyBtn.addEventListener('click', copyToClipboard);

  // Auto-generate on checkbox change
  [uppercaseCheck, lowercaseCheck, numbersCheck, symbolsCheck].forEach(checkbox => {
    checkbox.addEventListener('change', () => {
      const password = generatePassword();
      passwordOutput.value = password;
      updateStrength(password);
    });
  });

  // Auto-generate on length change
  lengthSlider.addEventListener('change', () => {
    const password = generatePassword();
    passwordOutput.value = password;
    updateStrength(password);
  });

  // Generate initial password
  const initialPassword = generatePassword();
  passwordOutput.value = initialPassword;
  updateStrength(initialPassword);
}
