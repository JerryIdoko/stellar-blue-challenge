import React, { useState } from 'react';
import { ShieldCheck, Gift, ArrowUpRight, TrendingUp, PlusCircle, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = ({ vaults = [], onStake, onUnstake, onCreateVault }) => {
  const [amount, setAmount] = useState('');

  if (vaults.length === 0) {
    return (
      <div className="pt-32 px-4 sm:px-6 max-w-7xl mx-auto pb-20 flex flex-col items-center justify-center min-h-[60vh]">
        <motion.div 
          className="text-center glass-card p-12 max-w-2xl bg-gradient-to-b from-brand-surface/80 to-brand-surface/40"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="w-20 h-20 bg-brand-primary/10 rounded-3xl flex items-center justify-center mb-8 mx-auto border border-brand-primary/20">
            <LayoutDashboard className="w-10 h-10 text-brand-primary" />
          </div>
          <h2 className="text-4xl font-bold mb-4 font-display">Welcome to your Dashboard</h2>
          <p className="text-white/50 text-lg mb-10 max-w-md mx-auto">
            You don't have any active vaults yet. Create your first secure vault to start managing and staking your organization's assets.
          </p>
          <button 
            onClick={onCreateVault}
            className="btn-primary flex items-center justify-center gap-3 w-full sm:w-auto mx-auto"
          >
            <PlusCircle className="w-5 h-5" />
            <span>Create Your First Vault</span>
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 px-4 sm:px-6 max-w-7xl mx-auto pb-20">
      <motion.div 
        className="mb-10"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h1 className="text-3xl sm:text-5xl font-bold mb-2 font-display">Staking Dashboard</h1>
        <p className="text-white/60">Secure the network and earn rewards in STR tokens.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Stake Assets Card */}
        <motion.div 
          className="glass-card p-6 sm:p-8 flex flex-col justify-between group hover:border-brand-primary/30 transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div>
            <div className="flex justify-between items-start mb-8">
              <div className="p-3 bg-brand-primary/10 rounded-xl">
                <ShieldCheck className="w-8 h-8 text-brand-primary" />
              </div>
              <div className="text-right">
                <span className="text-xs text-white/40 uppercase tracking-widest font-bold">Protocol APY</span>
                <p className="text-2xl font-bold text-brand-primary">12.5%</p>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-4">Stake Assets</h2>
            <p className="text-white/60 mb-6">Deposit XLM or USDC to begin earning your pro-rata share of block rewards.</p>
            
            <div className="relative mb-8">
              <input 
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-5 focus:outline-none focus:border-brand-primary transition-colors text-xl font-medium"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-2">
                <span className="text-white/40 font-bold uppercase text-sm">XLM</span>
                <button className="text-xs bg-white/10 px-2 py-1 rounded-lg hover:bg-white/20 transition-colors uppercase font-bold tracking-tight">MAX</button>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onStake(amount)}
            className="btn-primary w-full flex items-center justify-center space-x-2"
          >
            <span>Stake Now</span>
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </motion.div>

        {/* Your Rewards Card */}
        <motion.div 
          className="glass-card p-6 sm:p-8 flex flex-col justify-between group hover:border-brand-secondary/30 transition-all duration-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div>
            <div className="flex justify-between items-start mb-8">
              <div className="p-3 bg-brand-secondary/10 rounded-xl">
                <Gift className="w-8 h-8 text-brand-secondary" />
              </div>
              <div className="text-right">
                <span className="text-xs text-white/40 uppercase tracking-widest font-bold">Total Staked</span>
                <p className="text-2xl font-bold">5,240.00 XLM</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">Your Rewards</h2>
            <p className="text-white/60 mb-6">Collect your earned STR tokens and withdraw your original collateral anytime.</p>
            
            <div className="bg-white/5 rounded-2xl p-6 mb-8 border border-white/5 relative overflow-hidden group-hover:bg-white/[0.08] transition-colors">
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-white/40 text-sm mb-1 uppercase tracking-tight font-medium">STR Earned</p>
                  <p className="text-5xl font-bold tracking-tighter">124.85</p>
                </div>
                <TrendingUp className="w-12 h-12 text-brand-secondary/20 transition-transform group-hover:scale-110" />
              </div>
              <div className="absolute top-0 right-0 w-32 h-full bg-brand-secondary/5 blur-2xl -z-0" />
            </div>
          </div>

          <button 
            onClick={onUnstake}
            className="btn-secondary w-full"
          >
            Unstake & Claim
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
