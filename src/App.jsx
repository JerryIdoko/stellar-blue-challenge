import React, { useState, useEffect } from 'react';
import { 
  StellarWalletsKit, 
  WalletNetwork, 
  ALLOWED_WALLETS 
} from '@creit.tech/stellar-wallets-kit';
import { 
  SorobanRpc, 
  Contract, 
  TransactionBuilder, 
  nativeToScVal,
  TimeoutInfinite
} from '@stellar/stellar-sdk';
import toast, { Toaster } from 'react-hot-toast';
import { MessageSquare } from 'lucide-react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import LandingPage from './components/LandingPage';
import AdminDashboard from './components/AdminDashboard';
import FeedbackModal from './components/FeedbackModal';
import LiveActivityFeed from './components/LiveActivityFeed';
import { RPC_URL, STAKING_CONTRACT_ID, NETWORK_PASSPHRASE } from './constants';

const server = new SorobanRpc.Server(RPC_URL);

// Initialize the StellarWalletsKit
const kit = new StellarWalletsKit({
  network: WalletNetwork.TESTNET,
  allowedWallets: [
    ALLOWED_WALLETS.FREIGHTER,
    ALLOWED_WALLETS.XBULL,
    ALLOWED_WALLETS.ALBEDO,
  ],
});

function App() {
  const [address, setAddress] = useState('');
  const [vaults, setVaults] = useState([]); // Mocking vaults for demo
  const [isAdmin, setIsAdmin] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  // Check for hidden admin access via URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true') {
      setIsAdmin(true);
    }
  }, []);

  // Handle Wallet Connection
  const handleConnect = async () => {
    const loadingToast = toast.loading('Connecting to wallet...');
    try {
      await kit.openModal({
        onWalletSelected: async (option) => {
          kit.setWallet(option.id);
          const { address } = await kit.getAddress();
          setAddress(address);
          toast.success('Wallet connected!', { id: loadingToast });
        },
      });
    } catch (error) {
      console.error('Connection failed:', error);
      toast.error('Failed to connect wallet', { id: loadingToast });
    }
  };

  // Handle Staking
  const handleStake = async (amount) => {
    if (!address) return toast.error('Please connect your wallet');
    if (!amount || amount <= 0) return toast.error('Please enter a valid amount');
    
    const stakingToast = toast.loading('Initiating stake transaction...');
    try {
      const contract = new Contract(STAKING_CONTRACT_ID);
      const tx = new TransactionBuilder(await server.getAccount(address), {
        fee: '1000',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          contract.call(
            'deposit',
            nativeToScVal(address, { type: 'address' }),
            nativeToScVal(BigInt(amount * 10000000), { type: 'i128' })
          )
        )
        .setTimeout(TimeoutInfinite)
        .build();

      const { result } = await kit.signTransaction(tx.toXDR());
      const response = await server.sendTransaction(TransactionBuilder.fromXDR(result, NETWORK_PASSPHRASE));
      
      if (response.status === 'PENDING') {
        toast.success('Stake submitted to network!', { id: stakingToast });
      } else {
        toast.error('Stake transaction failed', { id: stakingToast });
      }
    } catch (error) {
      console.error(error);
      toast.error('Error: ' + error.message, { id: stakingToast });
    }
  };

  // Handle Unstaking
  const handleUnstake = async () => {
    if (!address) return toast.error('Please connect your wallet');

    const unstakeToast = toast.loading('Preparing unstake transaction...');
    try {
      const contract = new Contract(STAKING_CONTRACT_ID);
      const tx = new TransactionBuilder(await server.getAccount(address), {
        fee: '1000',
        networkPassphrase: NETWORK_PASSPHRASE,
      })
        .addOperation(
          contract.call('unstake', nativeToScVal(address, { type: 'address' }))
        )
        .setTimeout(TimeoutInfinite)
        .build();

      const { result } = await kit.signTransaction(tx.toXDR());
      await server.sendTransaction(TransactionBuilder.fromXDR(result, NETWORK_PASSPHRASE));
      toast.success('Unstake request submitted!', { id: unstakeToast });
    } catch (error) {
      console.error(error);
      toast.error('Error submitting unstake', { id: unstakeToast });
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1A1A1A',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '1rem',
          }
        }}
      />
      
      {!isAdmin && <Navbar address={address} onConnect={handleConnect} />}
      
      <main className="relative z-10">
        {isAdmin ? (
          <AdminDashboard onBack={() => setIsAdmin(false)} />
        ) : !address ? (
          <LandingPage onConnect={handleConnect} />
        ) : (
          <>
            <Dashboard 
              vaults={vaults} 
              onStake={handleStake} 
              onUnstake={handleUnstake} 
              onCreateVault={() => setVaults([{ id: 1 }])} 
            />
            <div className="max-w-7xl mx-auto px-6 pb-20">
              <LiveActivityFeed />
            </div>
          </>
        )}
      </main>

      {/* Floating Feedback Button */}
      <button
        onClick={() => setIsFeedbackOpen(true)}
        className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-brand-primary to-brand-secondary text-brand-dark p-4 rounded-2xl shadow-lg border border-white/20 hover:scale-110 active:scale-95 transition-all group flex items-center gap-2"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-bold whitespace-nowrap">
          Feedback
        </span>
      </button>

      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />

      <footer className="max-w-7xl mx-auto px-6 py-10 text-center text-white/20 text-sm border-t border-white/5">
        &copy; 2026 StellarStaking Protocol. Built for Soroban MVP.
      </footer>
    </div>
  );
}

export default App;
