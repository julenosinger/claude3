import { useState, useEffect, useRef } from "react";

// ─── Translations ───────────────────────────────────────────────────────────
const LANGS = {
  en: {
    flag: "🇺🇸", label: "English",
    title: "ARC AGENT NETWORK",
    subtitle: "Autonomous AI agents managing payments & contracts on Arc Testnet",
    nav: { dashboard: "Dashboard", agents: "Agents", contracts: "Contracts", payments: "Payments", deploy: "Deploy" },
    agents: { title: "Active Agents", new: "Deploy New Agent", status: "Status", tasks: "Tasks", balance: "Balance" },
    contracts: { title: "Smart Contracts", deploy: "Deploy Contract", name: "Contract Name", address: "Address", abi: "ABI", status: "Status" },
    payments: { title: "Payment Queue", send: "Send Payment", to: "Recipient", amount: "Amount (USDC)", memo: "Memo", confirm: "Confirm", cancel: "Cancel" },
    deploy: { title: "Deploy on Arc Testnet", rpc: "RPC URL", wallet: "Wallet Address", balance: "USDC Balance", faucet: "Get Testnet USDC", step1: "1. Connect Wallet", step2: "2. Fund via Faucet", step3: "3. Deploy Contract", step4: "4. Verify on Explorer" },
    dashboard: { title: "Network Overview", totalAgents: "Total Agents", activeContracts: "Active Contracts", processedPayments: "Processed Payments", networkStatus: "Network Status", recentActivity: "Recent Activity" },
    status: { active: "Active", idle: "Idle", processing: "Processing", pending: "Pending", confirmed: "Confirmed", failed: "Failed" },
    btn: { connect: "Connect Wallet", deploy: "Deploy", send: "Send", approve: "Approve", reject: "Reject", view: "View on Explorer", copy: "Copy" },
    toasts: { copied: "Copied to clipboard!", deployed: "Contract deployed!", sent: "Payment sent!" },
    agentTypes: { payment: "Payment Agent", contract: "Contract Agent", compliance: "Compliance Agent", oracle: "Oracle Agent" },
  },
  pt: {
    flag: "🇧🇷", label: "Português",
    title: "ARC AGENT NETWORK",
    subtitle: "Agentes de IA autônomos gerenciando pagamentos e contratos na Arc Testnet",
    nav: { dashboard: "Painel", agents: "Agentes", contracts: "Contratos", payments: "Pagamentos", deploy: "Deploy" },
    agents: { title: "Agentes Ativos", new: "Implantar Novo Agente", status: "Status", tasks: "Tarefas", balance: "Saldo" },
    contracts: { title: "Contratos Inteligentes", deploy: "Implantar Contrato", name: "Nome do Contrato", address: "Endereço", abi: "ABI", status: "Status" },
    payments: { title: "Fila de Pagamentos", send: "Enviar Pagamento", to: "Destinatário", amount: "Valor (USDC)", memo: "Memo", confirm: "Confirmar", cancel: "Cancelar" },
    deploy: { title: "Deploy na Arc Testnet", rpc: "URL RPC", wallet: "Endereço da Carteira", balance: "Saldo USDC", faucet: "Obter USDC de Teste", step1: "1. Conectar Carteira", step2: "2. Financiar via Faucet", step3: "3. Implantar Contrato", step4: "4. Verificar no Explorer" },
    dashboard: { title: "Visão Geral da Rede", totalAgents: "Total de Agentes", activeContracts: "Contratos Ativos", processedPayments: "Pagamentos Processados", networkStatus: "Status da Rede", recentActivity: "Atividade Recente" },
    status: { active: "Ativo", idle: "Ocioso", processing: "Processando", pending: "Pendente", confirmed: "Confirmado", failed: "Falhou" },
    btn: { connect: "Conectar Carteira", deploy: "Implantar", send: "Enviar", approve: "Aprovar", reject: "Rejeitar", view: "Ver no Explorer", copy: "Copiar" },
    toasts: { copied: "Copiado!", deployed: "Contrato implantado!", sent: "Pagamento enviado!" },
    agentTypes: { payment: "Agente de Pagamento", contract: "Agente de Contrato", compliance: "Agente de Compliance", oracle: "Agente Oracle" },
  },
  es: {
    flag: "🇪🇸", label: "Español",
    title: "ARC AGENT NETWORK",
    subtitle: "Agentes de IA autónomos gestionando pagos y contratos en Arc Testnet",
    nav: { dashboard: "Panel", agents: "Agentes", contracts: "Contratos", payments: "Pagos", deploy: "Desplegar" },
    agents: { title: "Agentes Activos", new: "Desplegar Nuevo Agente", status: "Estado", tasks: "Tareas", balance: "Saldo" },
    contracts: { title: "Contratos Inteligentes", deploy: "Desplegar Contrato", name: "Nombre del Contrato", address: "Dirección", abi: "ABI", status: "Estado" },
    payments: { title: "Cola de Pagos", send: "Enviar Pago", to: "Destinatario", amount: "Cantidad (USDC)", memo: "Memo", confirm: "Confirmar", cancel: "Cancelar" },
    deploy: { title: "Desplegar en Arc Testnet", rpc: "URL RPC", wallet: "Dirección de Cartera", balance: "Saldo USDC", faucet: "Obtener USDC de Prueba", step1: "1. Conectar Cartera", step2: "2. Financiar vía Faucet", step3: "3. Desplegar Contrato", step4: "4. Verificar en Explorer" },
    dashboard: { title: "Visión General de la Red", totalAgents: "Total de Agentes", activeContracts: "Contratos Activos", processedPayments: "Pagos Procesados", networkStatus: "Estado de la Red", recentActivity: "Actividad Reciente" },
    status: { active: "Activo", idle: "Inactivo", processing: "Procesando", pending: "Pendiente", confirmed: "Confirmado", failed: "Fallido" },
    btn: { connect: "Conectar Cartera", deploy: "Desplegar", send: "Enviar", approve: "Aprobar", reject: "Rechazar", view: "Ver en Explorer", copy: "Copiar" },
    toasts: { copied: "¡Copiado!", deployed: "¡Contrato desplegado!", sent: "¡Pago enviado!" },
    agentTypes: { payment: "Agente de Pago", contract: "Agente de Contrato", compliance: "Agente de Cumplimiento", oracle: "Agente Oráculo" },
  },
  zh: {
    flag: "🇨🇳", label: "中文",
    title: "ARC 智能代理网络",
    subtitle: "自主AI代理在Arc测试网上管理支付和合约",
    nav: { dashboard: "仪表板", agents: "代理", contracts: "合约", payments: "支付", deploy: "部署" },
    agents: { title: "活跃代理", new: "部署新代理", status: "状态", tasks: "任务", balance: "余额" },
    contracts: { title: "智能合约", deploy: "部署合约", name: "合约名称", address: "地址", abi: "ABI", status: "状态" },
    payments: { title: "支付队列", send: "发送支付", to: "收款人", amount: "金额 (USDC)", memo: "备注", confirm: "确认", cancel: "取消" },
    deploy: { title: "在Arc测试网上部署", rpc: "RPC地址", wallet: "钱包地址", balance: "USDC余额", faucet: "获取测试USDC", step1: "1. 连接钱包", step2: "2. 通过水龙头充值", step3: "3. 部署合约", step4: "4. 在浏览器中验证" },
    dashboard: { title: "网络概览", totalAgents: "代理总数", activeContracts: "活跃合约", processedPayments: "已处理支付", networkStatus: "网络状态", recentActivity: "最近活动" },
    status: { active: "活跃", idle: "空闲", processing: "处理中", pending: "待处理", confirmed: "已确认", failed: "失败" },
    btn: { connect: "连接钱包", deploy: "部署", send: "发送", approve: "批准", reject: "拒绝", view: "在浏览器查看", copy: "复制" },
    toasts: { copied: "已复制!", deployed: "合约已部署!", sent: "支付已发送!" },
    agentTypes: { payment: "支付代理", contract: "合约代理", compliance: "合规代理", oracle: "预言机代理" },
  },
  ar: {
    flag: "🇸🇦", label: "العربية",
    title: "شبكة عملاء ARC",
    subtitle: "عملاء ذكاء اصطناعي مستقلون يديرون المدفوعات والعقود على Arc Testnet",
    nav: { dashboard: "لوحة التحكم", agents: "العملاء", contracts: "العقود", payments: "المدفوعات", deploy: "النشر" },
    agents: { title: "العملاء النشطون", new: "نشر عميل جديد", status: "الحالة", tasks: "المهام", balance: "الرصيد" },
    contracts: { title: "العقود الذكية", deploy: "نشر عقد", name: "اسم العقد", address: "العنوان", abi: "ABI", status: "الحالة" },
    payments: { title: "قائمة المدفوعات", send: "إرسال دفعة", to: "المستلم", amount: "المبلغ (USDC)", memo: "ملاحظة", confirm: "تأكيد", cancel: "إلغاء" },
    deploy: { title: "النشر على Arc Testnet", rpc: "رابط RPC", wallet: "عنوان المحفظة", balance: "رصيد USDC", faucet: "الحصول على USDC للاختبار", step1: "١. توصيل المحفظة", step2: "٢. تمويل عبر الصنبور", step3: "٣. نشر العقد", step4: "٤. التحقق في المستكشف" },
    dashboard: { title: "نظرة عامة على الشبكة", totalAgents: "إجمالي العملاء", activeContracts: "العقود النشطة", processedPayments: "المدفوعات المعالجة", networkStatus: "حالة الشبكة", recentActivity: "النشاط الأخير" },
    status: { active: "نشط", idle: "خامل", processing: "جارٍ المعالجة", pending: "معلق", confirmed: "مؤكد", failed: "فشل" },
    btn: { connect: "توصيل المحفظة", deploy: "نشر", send: "إرسال", approve: "موافقة", reject: "رفض", view: "عرض في المستكشف", copy: "نسخ" },
    toasts: { copied: "تم النسخ!", deployed: "تم نشر العقد!", sent: "تم إرسال الدفعة!" },
    agentTypes: { payment: "عميل المدفوعات", contract: "عميل العقود", compliance: "عميل الامتثال", oracle: "عميل أوراكل" },
  },
  fr: {
    flag: "🇫🇷", label: "Français",
    title: "ARC AGENT NETWORK",
    subtitle: "Agents IA autonomes gérant paiements et contrats sur Arc Testnet",
    nav: { dashboard: "Tableau de bord", agents: "Agents", contracts: "Contrats", payments: "Paiements", deploy: "Déployer" },
    agents: { title: "Agents Actifs", new: "Déployer un Agent", status: "Statut", tasks: "Tâches", balance: "Solde" },
    contracts: { title: "Contrats Intelligents", deploy: "Déployer Contrat", name: "Nom du Contrat", address: "Adresse", abi: "ABI", status: "Statut" },
    payments: { title: "File de Paiements", send: "Envoyer Paiement", to: "Destinataire", amount: "Montant (USDC)", memo: "Mémo", confirm: "Confirmer", cancel: "Annuler" },
    deploy: { title: "Déployer sur Arc Testnet", rpc: "URL RPC", wallet: "Adresse du Portefeuille", balance: "Solde USDC", faucet: "Obtenir USDC de Test", step1: "1. Connecter Portefeuille", step2: "2. Financer via Faucet", step3: "3. Déployer Contrat", step4: "4. Vérifier sur Explorer" },
    dashboard: { title: "Vue d'ensemble du Réseau", totalAgents: "Total Agents", activeContracts: "Contrats Actifs", processedPayments: "Paiements Traités", networkStatus: "État du Réseau", recentActivity: "Activité Récente" },
    status: { active: "Actif", idle: "Inactif", processing: "En traitement", pending: "En attente", confirmed: "Confirmé", failed: "Échoué" },
    btn: { connect: "Connecter Portefeuille", deploy: "Déployer", send: "Envoyer", approve: "Approuver", reject: "Rejeter", view: "Voir sur Explorer", copy: "Copier" },
    toasts: { copied: "Copié!", deployed: "Contrat déployé!", sent: "Paiement envoyé!" },
    agentTypes: { payment: "Agent Paiement", contract: "Agent Contrat", compliance: "Agent Conformité", oracle: "Agent Oracle" },
  },
};

// ─── Mock Data ───────────────────────────────────────────────────────────────
const MOCK_AGENTS = [
  { id: 1, type: "payment", name: "PayBot Alpha", status: "active", tasks: 142, balance: "1,240.00", address: "0xB815A0c4bC23930119324d4359dB65e27A846A2d", lastAction: "Processed 3 USDC payment to 0xABC..." },
  { id: 2, type: "contract", name: "ContractBot V2", status: "processing", tasks: 89, balance: "580.00", address: "0x32368037b14819C9e5Dbe96b3d67C59b8c65c4BF", lastAction: "Deployed HelloArchitect contract" },
  { id: 3, type: "compliance", name: "CompliBot", status: "idle", tasks: 201, balance: "320.00", address: "0xD44f8dA3C2bA08E52ae6a2b63Ec1231aAb7E6A1c", lastAction: "Verified KYC for 12 addresses" },
  { id: 4, type: "oracle", name: "OracleAgent", status: "active", tasks: 567, balance: "2,100.00", address: "0x7eF6a5c1dF8b9Ae3c4B2d0E1a4F5c8E7b6A3D2e", lastAction: "Updated USDC/USD price feed" },
];

const MOCK_CONTRACTS = [
  { id: 1, name: "PaymentEscrow.sol", address: "0x32368037b14819C9e5Dbe96b3d67C59b8c65c4BF", status: "active", deployed: "2024-01-15", txHash: "0xeba0fcb5e528d586db0aeb2465a8fad0299330a9773ca62818a1827560a67346" },
  { id: 2, name: "AutoInvoice.sol", address: "0xD44f8dA3C2bA08E52ae6a2b63Ec1231aAb7E6A1c", status: "pending", deployed: "2024-01-16", txHash: "0x1234abcd5678efgh9012ijkl3456mnop7890qrst1234uvwx5678yzab9012cdef" },
  { id: 3, name: "MultiSigWallet.sol", address: "0x7eF6a5c1dF8b9Ae3c4B2d0E1a4F5c8E7b6A3D2e", status: "active", deployed: "2024-01-17", txHash: "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890" },
];

const MOCK_PAYMENTS = [
  { id: 1, from: "PayBot Alpha", to: "0xABC...123", amount: "150.00", memo: "Invoice #1042", status: "confirmed", time: "2 min ago" },
  { id: 2, from: "PayBot Alpha", to: "0xDEF...456", amount: "75.50", memo: "Subscription renewal", status: "pending", time: "5 min ago" },
  { id: 3, from: "ContractBot V2", to: "0xGHI...789", amount: "500.00", memo: "Contract escrow release", status: "confirmed", time: "12 min ago" },
  { id: 4, from: "PayBot Alpha", to: "0xJKL...012", amount: "25.00", memo: "Gas reimbursement", status: "failed", time: "18 min ago" },
];

const ACTIVITY_LOG = [
  { time: "00:02", msg: "PayBot Alpha: Processed payment 150 USDC → 0xABC...", type: "payment" },
  { time: "00:05", msg: "OracleAgent: Price feed updated — USDC/USD: 1.0001", type: "oracle" },
  { time: "00:08", msg: "ContractBot V2: Deployed PaymentEscrow.sol", type: "contract" },
  { time: "00:12", msg: "CompliBot: KYC verified for batch of 12 addresses", type: "compliance" },
  { time: "00:15", msg: "Arc Testnet: Block #1,204,567 finalized — 0 ms latency", type: "network" },
  { time: "00:19", msg: "PayBot Alpha: Payment failed — insufficient gas", type: "error" },
];

// ─── Components ──────────────────────────────────────────────────────────────
const statusColor = (s) => ({
  active: "#00FF9C", idle: "#888", processing: "#FFD700", pending: "#FFD700", confirmed: "#00FF9C", failed: "#FF4444"
}[s] || "#888");

const AgentIcon = ({ type }) => {
  const icons = { payment: "₿", contract: "📋", compliance: "🛡", oracle: "🔮" };
  return <span style={{ fontSize: 22 }}>{icons[type] || "🤖"}</span>;
};

export default function App() {
  const [lang, setLang] = useState("en");
  const [tab, setTab] = useState("dashboard");
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [toast, setToast] = useState(null);
  const [payForm, setPayForm] = useState({ to: "", amount: "", memo: "" });
  const [deployForm, setDeployForm] = useState({ name: "", code: "" });
  const [agents, setAgents] = useState(MOCK_AGENTS);
  const [payments, setPayments] = useState(MOCK_PAYMENTS);
  const [contracts, setContracts] = useState(MOCK_CONTRACTS);
  const [activity, setActivity] = useState(ACTIVITY_LOG);
  const [ticker, setTicker] = useState(0);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const logRef = useRef(null);

  const t = LANGS[lang];
  const isRTL = lang === "ar";

  // Simulate live activity
  useEffect(() => {
    const interval = setInterval(() => {
      setTicker(x => x + 1);
      setAgents(prev => prev.map(a => ({
        ...a,
        tasks: a.tasks + Math.floor(Math.random() * 2),
        status: Math.random() > 0.85 ? (Math.random() > 0.5 ? "active" : "processing") : a.status
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = 0;
  }, [activity]);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };

  const connectWallet = () => {
    const addr = "0xB815A0c4bC23930" + Math.random().toString(16).slice(2, 18).toUpperCase();
    setWalletAddress(addr);
    setWalletConnected(true);
    showToast("Wallet connected: " + addr.slice(0, 14) + "...");
  };

  const handleSendPayment = () => {
    if (!payForm.to || !payForm.amount) return;
    const newPay = { id: Date.now(), from: "PayBot Alpha", to: payForm.to.slice(0,10)+"...", amount: parseFloat(payForm.amount).toFixed(2), memo: payForm.memo, status: "pending", time: "just now" };
    setPayments(prev => [newPay, ...prev]);
    setActivity(prev => [{ time: "now", msg: `PayBot Alpha: Sent ${payForm.amount} USDC → ${payForm.to.slice(0,12)}...`, type: "payment" }, ...prev]);
    setShowPaymentModal(false);
    setPayForm({ to: "", amount: "", memo: "" });
    showToast(t.toasts.sent);
  };

  const handleDeploy = () => {
    if (!deployForm.name) return;
    const addr = "0x" + Math.random().toString(16).slice(2, 42).toUpperCase();
    const tx = "0x" + Math.random().toString(16).slice(2, 66);
    setContracts(prev => [{ id: Date.now(), name: deployForm.name + ".sol", address: addr, status: "pending", deployed: new Date().toISOString().slice(0, 10), txHash: tx }, ...prev]);
    setActivity(prev => [{ time: "now", msg: `ContractBot V2: Deployed ${deployForm.name}.sol`, type: "contract" }, ...prev]);
    setShowDeployModal(false);
    setDeployForm({ name: "", code: "" });
    showToast(t.toasts.deployed);
  };

  const copy = (text) => { navigator.clipboard?.writeText(text); showToast(t.toasts.copied); };

  const styles = {
    app: { minHeight: "100vh", background: "#030810", color: "#E0E8F0", fontFamily: "'IBM Plex Mono', 'Courier New', monospace", direction: isRTL ? "rtl" : "ltr", position: "relative", overflow: "hidden" },
    grid: { position: "fixed", inset: 0, backgroundImage: "linear-gradient(rgba(0,255,156,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,156,0.03) 1px,transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" },
    header: { borderBottom: "1px solid rgba(0,255,156,0.15)", padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", backdropFilter: "blur(10px)", background: "rgba(3,8,16,0.9)", position: "sticky", top: 0, zIndex: 100 },
    logo: { fontSize: 20, fontWeight: 900, letterSpacing: "0.3em", color: "#00FF9C", textShadow: "0 0 20px rgba(0,255,156,0.5)" },
    subtitle: { fontSize: 11, color: "#4A6070", letterSpacing: "0.1em", marginTop: 2 },
    nav: { display: "flex", gap: 4 },
    navBtn: (active) => ({ padding: "8px 16px", background: active ? "rgba(0,255,156,0.1)" : "transparent", border: `1px solid ${active ? "rgba(0,255,156,0.4)" : "transparent"}`, color: active ? "#00FF9C" : "#4A6070", cursor: "pointer", fontSize: 12, letterSpacing: "0.1em", transition: "all 0.2s", fontFamily: "inherit" }),
    main: { padding: "32px", maxWidth: 1400, margin: "0 auto" },
    sectionTitle: { fontSize: 13, letterSpacing: "0.3em", color: "#00FF9C", marginBottom: 24, textTransform: "uppercase", borderBottom: "1px solid rgba(0,255,156,0.15)", paddingBottom: 12 },
    grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 },
    card: { background: "rgba(5,15,25,0.8)", border: "1px solid rgba(0,255,156,0.1)", padding: 20, transition: "border-color 0.2s", cursor: "default" },
    statGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 32 },
    statCard: { background: "rgba(5,15,25,0.8)", border: "1px solid rgba(0,255,156,0.1)", padding: 24, textAlign: "center" },
    statVal: { fontSize: 32, fontWeight: 900, color: "#00FF9C", display: "block" },
    statLabel: { fontSize: 11, color: "#4A6070", letterSpacing: "0.1em", marginTop: 6 },
    badge: (s) => ({ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 10, padding: "3px 10px", border: `1px solid ${statusColor(s)}33`, color: statusColor(s), letterSpacing: "0.1em" }),
    dot: (s) => ({ width: 6, height: 6, borderRadius: "50%", background: statusColor(s), boxShadow: `0 0 6px ${statusColor(s)}` }),
    btn: (variant) => ({ padding: "10px 20px", border: `1px solid ${variant === "primary" ? "#00FF9C" : "rgba(0,255,156,0.2)"}`, background: variant === "primary" ? "rgba(0,255,156,0.1)" : "transparent", color: variant === "primary" ? "#00FF9C" : "#4A6070", cursor: "pointer", fontSize: 12, letterSpacing: "0.15em", fontFamily: "inherit", transition: "all 0.2s", textTransform: "uppercase" }),
    input: { width: "100%", background: "rgba(0,255,156,0.03)", border: "1px solid rgba(0,255,156,0.2)", color: "#E0E8F0", padding: "10px 14px", fontFamily: "inherit", fontSize: 12, outline: "none", boxSizing: "border-box" },
    modal: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200, backdropFilter: "blur(4px)" },
    modalBox: { background: "#030810", border: "1px solid rgba(0,255,156,0.3)", padding: 32, width: "min(500px,90vw)", boxShadow: "0 0 60px rgba(0,255,156,0.1)" },
    toast: { position: "fixed", bottom: 24, right: 24, background: "#030810", border: "1px solid #00FF9C", color: "#00FF9C", padding: "12px 24px", fontSize: 12, letterSpacing: "0.1em", zIndex: 300, boxShadow: "0 0 20px rgba(0,255,156,0.3)" },
    logEntry: (type) => ({ padding: "8px 12px", borderLeft: `2px solid ${type === "error" ? "#FF4444" : type === "network" ? "#00BFFF" : "#00FF9C"}40`, marginBottom: 6, fontSize: 11, color: type === "error" ? "#FF6666" : "#5A7A8A", display: "flex", gap: 12 }),
    tableRow: { borderBottom: "1px solid rgba(0,255,156,0.05)", padding: "12px 0", display: "grid", alignItems: "center" },
    tag: (type) => ({ fontSize: 9, padding: "2px 8px", background: `${type === "payment" ? "#00FF9C" : type === "contract" ? "#4488FF" : type === "oracle" ? "#AA44FF" : "#FF8844"}18`, color: type === "payment" ? "#00FF9C" : type === "contract" ? "#4488FF" : type === "oracle" ? "#AA44FF" : "#FF8844", border: `1px solid currentColor`, letterSpacing: "0.1em" }),
  };

  const renderDashboard = () => (
    <div>
      <h2 style={styles.sectionTitle}>◈ {t.dashboard.title}</h2>
      <div style={styles.statGrid}>
        {[
          [t.dashboard.totalAgents, agents.length, "AGENTS"],
          [t.dashboard.activeContracts, contracts.filter(c => c.status === "active").length, "CONTRACTS"],
          [t.dashboard.processedPayments, payments.filter(p => p.status === "confirmed").length + 1041, "PAYMENTS"],
          [t.dashboard.networkStatus, "LIVE", "ARC TESTNET"],
        ].map(([label, val, sub]) => (
          <div key={label} style={styles.statCard}>
            <span style={styles.statVal}>{val}</span>
            <div style={{ fontSize: 10, color: "#4A6070", letterSpacing: "0.15em", marginTop: 4 }}>{label}</div>
            <div style={{ fontSize: 9, color: "#2A4050", marginTop: 4 }}>{sub}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#00FF9C", marginBottom: 12 }}>▸ {t.dashboard.recentActivity}</div>
          <div ref={logRef} style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(0,255,156,0.08)", maxHeight: 320, overflowY: "auto", padding: 8 }}>
            {activity.map((a, i) => (
              <div key={i} style={styles.logEntry(a.type)}>
                <span style={{ color: "#2A5040", minWidth: 35 }}>{a.time}</span>
                <span>{a.msg}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#00FF9C", marginBottom: 12 }}>▸ Arc Testnet Info</div>
          <div style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(0,255,156,0.08)", padding: 20 }}>
            {[
              ["RPC URL", "https://rpc.testnet.arc.network"],
              ["Chain ID", "2024"],
              ["Native Gas Token", "USDC"],
              ["Explorer", "testnet.arcscan.app"],
              ["Faucet", "faucet.circle.com"],
              ["Block Time", "~1 second"],
              ["Finality", "Deterministic"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(0,255,156,0.05)", fontSize: 11 }}>
                <span style={{ color: "#4A6070" }}>{k}</span>
                <span style={{ color: "#00FF9C", fontSize: 10 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAgents = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ ...styles.sectionTitle, marginBottom: 0 }}>◈ {t.agents.title}</h2>
        <button style={styles.btn("primary")} onClick={() => showToast("Agent deployment: Connect wallet first")}>{t.agents.new}</button>
      </div>
      <div style={styles.grid2}>
        {agents.map(agent => (
          <div key={agent.id} style={{ ...styles.card, borderColor: agent.status === "active" ? "rgba(0,255,156,0.25)" : "rgba(0,255,156,0.08)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <AgentIcon type={agent.type} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, letterSpacing: "0.05em" }}>{agent.name}</div>
                  <span style={styles.tag(agent.type)}>{t.agentTypes[agent.type]}</span>
                </div>
              </div>
              <span style={styles.badge(agent.status)}><span style={styles.dot(agent.status)} />{t.status[agent.status]}</span>
            </div>
            <div style={{ fontSize: 11, color: "#2A5060", marginBottom: 12, padding: "8px 0", borderTop: "1px solid rgba(0,255,156,0.05)", borderBottom: "1px solid rgba(0,255,156,0.05)" }}>
              {agent.lastAction}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><div style={{ fontSize: 9, color: "#2A4050", letterSpacing: "0.15em" }}>{t.agents.tasks}</div><div style={{ fontSize: 18, fontWeight: 700, color: "#E0E8F0" }}>{agent.tasks.toLocaleString()}</div></div>
              <div><div style={{ fontSize: 9, color: "#2A4050", letterSpacing: "0.15em" }}>{t.agents.balance}</div><div style={{ fontSize: 18, fontWeight: 700, color: "#00FF9C" }}>${agent.balance}</div></div>
            </div>
            <div style={{ marginTop: 12, fontSize: 10, color: "#1A3040", display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis" }}>{agent.address}</span>
              <button style={{ ...styles.btn(), padding: "4px 8px", fontSize: 9 }} onClick={() => copy(agent.address)}>{t.btn.copy}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContracts = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ ...styles.sectionTitle, marginBottom: 0 }}>◈ {t.contracts.title}</h2>
        <button style={styles.btn("primary")} onClick={() => walletConnected ? setShowDeployModal(true) : showToast("Connect wallet first!")}>{t.contracts.deploy}</button>
      </div>
      <div style={{ background: "rgba(5,15,25,0.8)", border: "1px solid rgba(0,255,156,0.1)" }}>
        <div style={{ ...styles.tableRow, gridTemplateColumns: "2fr 3fr 1fr 1fr 1fr", padding: "8px 16px", borderBottom: "1px solid rgba(0,255,156,0.1)" }}>
          {[t.contracts.name, t.contracts.address, t.contracts.status, "Deployed", "Actions"].map(h => (
            <span key={h} style={{ fontSize: 9, color: "#2A4050", letterSpacing: "0.15em" }}>{h}</span>
          ))}
        </div>
        {contracts.map(c => (
          <div key={c.id} style={{ ...styles.tableRow, gridTemplateColumns: "2fr 3fr 1fr 1fr 1fr", padding: "14px 16px" }}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>{c.name}</span>
            <span style={{ fontSize: 10, color: "#4A6070" }}>{c.address.slice(0, 18)}...</span>
            <span style={styles.badge(c.status)}><span style={styles.dot(c.status)} />{t.status[c.status]}</span>
            <span style={{ fontSize: 10, color: "#4A6070" }}>{c.deployed}</span>
            <div style={{ display: "flex", gap: 4 }}>
              <button style={{ ...styles.btn(), padding: "4px 8px", fontSize: 9 }} onClick={() => copy(c.txHash)}>{t.btn.copy}</button>
              <a href={`https://testnet.arcscan.app/tx/${c.txHash}`} target="_blank" rel="noopener noreferrer" style={{ ...styles.btn(), padding: "4px 8px", fontSize: 9, textDecoration: "none", display: "inline-block" }}>↗</a>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24, background: "rgba(0,255,156,0.03)", border: "1px solid rgba(0,255,156,0.08)", padding: 20 }}>
        <div style={{ fontSize: 10, color: "#00FF9C", letterSpacing: "0.2em", marginBottom: 12 }}>◈ SAMPLE CONTRACT — PaymentManager.sol</div>
        <pre style={{ fontSize: 10, color: "#3A6050", lineHeight: 1.8, overflow: "auto" }}>{`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.30;

contract PaymentManager {
    address public owner;
    mapping(address => uint256) public balances;
    event PaymentSent(address to, uint256 amount, string memo);

    constructor() { owner = msg.sender; }

    function deposit() public payable {
        balances[msg.sender] += msg.value;
    }

    function sendPayment(address to, uint256 amount, string memory memo) public {
        require(balances[msg.sender] >= amount, "Insufficient balance");
        balances[msg.sender] -= amount;
        balances[to] += amount;
        emit PaymentSent(to, amount, memo);
    }
}`}</pre>
      </div>
    </div>
  );

  const renderPayments = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ ...styles.sectionTitle, marginBottom: 0 }}>◈ {t.payments.title}</h2>
        <button style={styles.btn("primary")} onClick={() => setShowPaymentModal(true)}>{t.payments.send}</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {payments.map(p => (
          <div key={p.id} style={{ ...styles.card, display: "grid", gridTemplateColumns: "2fr 2fr 1.5fr 1fr 1fr 1fr", alignItems: "center", gap: 12 }}>
            <div>
              <div style={{ fontSize: 10, color: "#2A4050" }}>FROM</div>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{p.from}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: "#2A4050" }}>TO</div>
              <div style={{ fontSize: 12 }}>{p.to}</div>
            </div>
            <div>
              <div style={{ fontSize: 10, color: "#2A4050" }}>AMOUNT</div>
              <div style={{ fontSize: 16, fontWeight: 900, color: "#00FF9C" }}>${p.amount}</div>
            </div>
            <div style={{ fontSize: 10, color: "#4A6070" }}>{p.memo}</div>
            <span style={styles.badge(p.status)}><span style={styles.dot(p.status)} />{t.status[p.status]}</span>
            <span style={{ fontSize: 10, color: "#2A4050" }}>{p.time}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDeploy = () => (
    <div>
      <h2 style={styles.sectionTitle}>◈ {t.deploy.title}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
            {[t.deploy.step1, t.deploy.step2, t.deploy.step3, t.deploy.step4].map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 16, alignItems: "center", padding: 16, background: "rgba(0,255,156,0.03)", border: `1px solid rgba(0,255,156,${walletConnected && i === 0 ? "0.4" : "0.08"})` }}>
                <div style={{ width: 32, height: 32, border: "1px solid rgba(0,255,156,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, color: "#00FF9C", flexShrink: 0 }}>{i + 1}</div>
                <span style={{ fontSize: 12 }}>{step}</span>
                {walletConnected && i === 0 && <span style={{ marginLeft: "auto", ...styles.badge("active") }}><span style={styles.dot("active")} />Done</span>}
              </div>
            ))}
          </div>
          {!walletConnected ? (
            <button style={{ ...styles.btn("primary"), width: "100%", padding: "14px" }} onClick={connectWallet}>{t.btn.connect}</button>
          ) : (
            <div style={{ padding: 16, background: "rgba(0,255,156,0.05)", border: "1px solid rgba(0,255,156,0.3)", fontSize: 11 }}>
              <div style={{ color: "#00FF9C", marginBottom: 8 }}>✓ WALLET CONNECTED</div>
              <div style={{ color: "#4A6070", wordBreak: "break-all" }}>{walletAddress}</div>
            </div>
          )}
        </div>
        <div>
          <div style={{ background: "rgba(0,0,0,0.4)", border: "1px solid rgba(0,255,156,0.08)", padding: 20 }}>
            <div style={{ fontSize: 10, color: "#00FF9C", letterSpacing: "0.2em", marginBottom: 16 }}>◈ NETWORK CONFIG</div>
            {[
              ["Network Name", "Arc Testnet"],
              [t.deploy.rpc, "https://rpc.testnet.arc.network"],
              ["Chain ID", "2024"],
              ["Currency Symbol", "USDC"],
              ["Block Explorer", "https://testnet.arcscan.app"],
            ].map(([k, v]) => (
              <div key={k} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 9, color: "#2A4050", letterSpacing: "0.15em", marginBottom: 4 }}>{k}</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <input readOnly value={v} style={{ ...styles.input, flex: 1 }} />
                  <button style={{ ...styles.btn(), padding: "8px 12px", flexShrink: 0 }} onClick={() => copy(v)}>{t.btn.copy}</button>
                </div>
              </div>
            ))}
            <a href="https://faucet.circle.com" target="_blank" rel="noopener noreferrer" style={{ ...styles.btn("primary"), display: "block", textAlign: "center", textDecoration: "none", marginTop: 16, padding: "12px" }}>
              💧 {t.deploy.faucet}
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.app}>
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;700;900&display=swap" rel="stylesheet" />
      <div style={styles.grid} />

      {/* Header */}
      <header style={styles.header}>
        <div>
          <div style={styles.logo}>⬡ {t.title}</div>
          <div style={styles.subtitle}>{t.subtitle}</div>
        </div>
        <nav style={styles.nav}>
          {Object.entries(t.nav).map(([key, label]) => (
            <button key={key} style={styles.navBtn(tab === key)} onClick={() => setTab(key)}>{label}</button>
          ))}
        </nav>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {/* Language Selector */}
          <div style={{ position: "relative" }}>
            <button style={{ ...styles.btn(), padding: "8px 12px", fontSize: 14 }} onClick={() => setShowLangMenu(!showLangMenu)}>
              {LANGS[lang].flag}
            </button>
            {showLangMenu && (
              <div style={{ position: "absolute", top: "100%", right: 0, background: "#030810", border: "1px solid rgba(0,255,156,0.2)", zIndex: 50, minWidth: 140 }}>
                {Object.entries(LANGS).map(([code, { flag, label }]) => (
                  <button key={code} style={{ display: "block", width: "100%", padding: "10px 16px", background: lang === code ? "rgba(0,255,156,0.08)" : "transparent", border: "none", color: lang === code ? "#00FF9C" : "#E0E8F0", cursor: "pointer", textAlign: "left", fontSize: 12, fontFamily: "inherit" }}
                    onClick={() => { setLang(code); setShowLangMenu(false); }}>
                    {flag} {label}
                  </button>
                ))}
              </div>
            )}
          </div>
          {!walletConnected ? (
            <button style={styles.btn("primary")} onClick={connectWallet}>{t.btn.connect}</button>
          ) : (
            <div style={{ ...styles.badge("active"), padding: "8px 12px" }}>
              <span style={styles.dot("active")} />{walletAddress.slice(0, 10)}...
            </div>
          )}
        </div>
      </header>

      {/* Main */}
      <main style={styles.main}>
        {tab === "dashboard" && renderDashboard()}
        {tab === "agents" && renderAgents()}
        {tab === "contracts" && renderContracts()}
        {tab === "payments" && renderPayments()}
        {tab === "deploy" && renderDeploy()}
      </main>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div style={styles.modal} onClick={() => setShowPaymentModal(false)}>
          <div style={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 12, color: "#00FF9C", letterSpacing: "0.3em", marginBottom: 24 }}>◈ {t.payments.send}</div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: "#2A4050", letterSpacing: "0.15em", marginBottom: 6 }}>{t.payments.to}</div>
              <input style={styles.input} value={payForm.to} onChange={e => setPayForm({ ...payForm, to: e.target.value })} placeholder="0x..." />
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: "#2A4050", letterSpacing: "0.15em", marginBottom: 6 }}>{t.payments.amount}</div>
              <input style={styles.input} type="number" value={payForm.amount} onChange={e => setPayForm({ ...payForm, amount: e.target.value })} placeholder="0.00" />
            </div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, color: "#2A4050", letterSpacing: "0.15em", marginBottom: 6 }}>{t.payments.memo}</div>
              <input style={styles.input} value={payForm.memo} onChange={e => setPayForm({ ...payForm, memo: e.target.value })} placeholder="Invoice #..." />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...styles.btn("primary"), flex: 1 }} onClick={handleSendPayment}>{t.payments.confirm}</button>
              <button style={{ ...styles.btn(), flex: 1 }} onClick={() => setShowPaymentModal(false)}>{t.payments.cancel}</button>
            </div>
          </div>
        </div>
      )}

      {/* Deploy Modal */}
      {showDeployModal && (
        <div style={styles.modal} onClick={() => setShowDeployModal(false)}>
          <div style={styles.modalBox} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: 12, color: "#00FF9C", letterSpacing: "0.3em", marginBottom: 24 }}>◈ {t.contracts.deploy}</div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: "#2A4050", letterSpacing: "0.15em", marginBottom: 6 }}>{t.contracts.name}</div>
              <input style={styles.input} value={deployForm.name} onChange={e => setDeployForm({ ...deployForm, name: e.target.value })} placeholder="MyContract" />
            </div>
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, color: "#2A4050", letterSpacing: "0.15em", marginBottom: 6 }}>Solidity Code (optional)</div>
              <textarea style={{ ...styles.input, height: 120, resize: "vertical" }} value={deployForm.code} onChange={e => setDeployForm({ ...deployForm, code: e.target.value })} placeholder="// SPDX-License-Identifier: MIT&#10;pragma solidity ^0.8.30;..." />
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button style={{ ...styles.btn("primary"), flex: 1 }} onClick={handleDeploy}>{t.btn.deploy} → Arc Testnet</button>
              <button style={{ ...styles.btn(), flex: 1 }} onClick={() => setShowDeployModal(false)}>{t.payments.cancel}</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && <div style={styles.toast}>{toast}</div>}
    </div>
  );
}
