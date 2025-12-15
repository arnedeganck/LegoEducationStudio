import React, { useState, useEffect } from 'react';
import { Workshop, TargetGroup } from '../types';
import { Trash2, Plus, X, Pencil, Loader2, User, Key, Users } from 'lucide-react';
import { WorkshopService } from '../services/workshopService';
import { auth, isConfigured } from '../firebase';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

interface AdminDashboardProps {
  workshops: Workshop[];
  onUpdate: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ workshops, onUpdate }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isChecking, setIsChecking] = useState(true);
  const [activeUser, setActiveUser] = useState<string>('');

  // View state
  const [activeTab, setActiveTab] = useState<'WORKSHOPS' | 'USERS'>('WORKSHOPS');

  // Workshop Form State
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  
  const [newWorkshop, setNewWorkshop] = useState<Partial<Workshop>>({
    title: '',
    description: '',
    duration: '',
    image: 'https://picsum.photos/800/600',
    tags: [],
    targetGroups: [],
    program: '',
    objectives: []
  });
  const [tagInput, setTagInput] = useState('');
  const [objectivesInput, setObjectivesInput] = useState('');

  // User Management State
  const [allowedUsers, setAllowedUsers] = useState<{id: string, email: string}[]>([]);
  const [newUserEmail, setNewUserEmail] = useState('');

  // Check Auth Status on Mount
  useEffect(() => {
    if (!isConfigured) {
        // In Demo mode, we don't check firebase auth on load
        setIsChecking(false);
        return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
         // Verify against whitelist
         const isAllowed = await WorkshopService.isUserAllowed(user.email || '');
         if (isAllowed) {
             setIsAuthenticated(true);
             setActiveUser(user.email || '');
             loadUsers();
         } else {
             // Valid firebase user, but not in our whitelist
             await signOut(auth);
             setError('Toegang geweigerd. Uw e-mailadres staat niet op de lijst.');
             setIsAuthenticated(false);
         }
      } else {
         setIsAuthenticated(false);
      }
      setIsChecking(false);
    });
    return () => unsubscribe();
  }, []);

  const loadUsers = async () => {
      const users = await WorkshopService.getAllowedUsers();
      setAllowedUsers(users);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsChecking(true);
    setError('');

    // --- DEMO / TEST MODE BYPASS ---
    if (!isConfigured) {
        if (email.toLowerCase() === 'admin@ledo.be' && password === 'Ledo2025') {
            setIsAuthenticated(true);
            setActiveUser('admin@ledo.be (DEMO)');
            setAllowedUsers([
                { id: '1', email: 'admin@ledo.be' },
                { id: '2', email: 'directie@school.be' }
            ]);
            setIsChecking(false);
            return;
        } else {
            setError('Demo wachtwoord onjuist. Gebruik: admin@ledo.be / Ledo2025');
            setIsChecking(false);
            return;
        }
    }

    try {
        // 1. Auth with Firebase
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // 2. Check Whitelist in Firestore
        const isAllowed = await WorkshopService.isUserAllowed(user.email || '');
        
        if (!isAllowed) {
            await signOut(auth);
            setError('Dit e-mailadres heeft geen rechten om het dashboard te openen.');
            setIsChecking(false);
            return;
        }

        // Success
        setEmail('');
        setPassword('');
    } catch (err: any) {
        console.error(err);
        if (err.code === 'auth/invalid-credential') {
            setError('E-mailadres of wachtwoord onjuist.');
        } else if (err.code === 'auth/too-many-requests') {
            setError('Te veel pogingen. Probeer het later opnieuw.');
        } else {
            setError('Er ging iets mis bij het inloggen.');
        }
        setIsChecking(false);
    }
  };

  const handleLogout = async () => {
      if (isConfigured) {
        await signOut(auth);
      }
      setIsAuthenticated(false);
  };

  // --- WORKSHOP ACTIONS ---

  const handleDelete = async (id: string) => {
    if (window.confirm('Ben je zeker dat je deze workshop wilt verwijderen?')) {
      await WorkshopService.delete(id);
      onUpdate();
      if (editingId === id) resetForm();
    }
  };

  const handleEdit = (workshop: Workshop) => {
    setNewWorkshop({ ...workshop });
    setObjectivesInput(workshop.objectives.join('\n'));
    setEditingId(workshop.id);
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetForm = () => {
    setIsAdding(false);
    setEditingId(null);
    setNewWorkshop({
      title: '',
      description: '',
      duration: '',
      image: 'https://picsum.photos/800/600',
      tags: [],
      targetGroups: [],
      program: '',
      objectives: []
    });
    setTagInput('');
    setObjectivesInput('');
  };

  const handleSaveWorkshop = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWorkshop.title || !newWorkshop.description) return;
    
    setIsSaving(true);
    const objectivesArray = objectivesInput.split('\n').map(line => line.trim()).filter(line => line.length > 0);

    const workshopData: any = {
      title: newWorkshop.title!,
      description: newWorkshop.description!,
      image: newWorkshop.image || 'https://picsum.photos/800/600',
      duration: newWorkshop.duration || '2.5 uur',
      targetGroups: newWorkshop.targetGroups?.length ? newWorkshop.targetGroups : [TargetGroup.GRAAD_1],
      tags: newWorkshop.tags || ['Techniek'],
      program: newWorkshop.program || '',
      objectives: objectivesArray.length > 0 ? objectivesArray : (newWorkshop.objectives || [])
    };

    try {
        if (editingId) {
            await WorkshopService.update({ id: editingId, ...workshopData });
        } else {
            await WorkshopService.add(workshopData);
        }
        onUpdate();
        resetForm();
    } catch (e) {
        if (!isConfigured) {
            alert('In DEMO modus worden wijzigingen niet echt opgeslagen.');
            resetForm();
        } else {
            alert('Fout bij opslaan. Controleer je internetverbinding.');
        }
    } finally {
        setIsSaving(false);
    }
  };

  const toggleTargetGroup = (group: TargetGroup) => {
    const currentGroups = newWorkshop.targetGroups || [];
    if (currentGroups.includes(group)) {
      setNewWorkshop({ ...newWorkshop, targetGroups: currentGroups.filter(g => g !== group) });
    } else {
      setNewWorkshop({ ...newWorkshop, targetGroups: [...currentGroups, group] });
    }
  };

  const addTag = () => {
    if (tagInput.trim()) {
      setNewWorkshop({ ...newWorkshop, tags: [...(newWorkshop.tags || []), tagInput.trim()] });
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
      setNewWorkshop({ ...newWorkshop, tags: (newWorkshop.tags || []).filter(t => t !== tagToRemove) });
  };

  // --- USER MANAGEMENT ACTIONS ---

  const handleAddUser = async (e: React.FormEvent) => {
      e.preventDefault();
      if(!newUserEmail.trim()) return;
      await WorkshopService.addAllowedUser(newUserEmail);
      if (!isConfigured) {
          setAllowedUsers([...allowedUsers, { id: Date.now().toString(), email: newUserEmail }]);
      } else {
          loadUsers();
      }
      setNewUserEmail('');
  };

  const handleRemoveUser = async (id: string) => {
      if(window.confirm('Toegang intrekken voor deze gebruiker?')) {
          await WorkshopService.removeAllowedUser(id);
          if (!isConfigured) {
              setAllowedUsers(allowedUsers.filter(u => u.id !== id));
          } else {
              loadUsers();
          }
      }
  };


  if (isChecking) {
      return <div className="min-h-screen flex items-center justify-center bg-slate-100"><Loader2 className="animate-spin text-[#d6af00] w-10 h-10" /></div>;
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border-b-4 border-[#d6af00]">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-[#d6af00]">
              <Key size={32} />
            </div>
          </div>
          <h2 className="text-2xl font-display font-bold text-center text-[#555555] mb-2">Studio Beheer</h2>
          <p className="text-center text-slate-500 mb-6">
            {!isConfigured ? 'DEMO MODUS: Log in met admin@ledo.be' : 'Log in met uw Firebase account.'}
          </p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-[#d6af00] focus:outline-none transition-colors text-[#555555] font-medium placeholder:text-slate-400"
                placeholder="naam@school.be"
                required
              />
            </div>
            <div className="relative">
              <Key className="absolute left-3 top-3.5 text-slate-400 w-5 h-5" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-[#d6af00] focus:outline-none transition-colors text-[#555555] font-medium placeholder:text-slate-400"
                placeholder="Wachtwoord..."
                required
              />
            </div>
            
            {error && (
                <div className="bg-red-50 text-red-500 text-sm p-3 rounded-lg font-medium border border-red-100">
                    {error}
                </div>
            )}
            
            <button 
                type="submit" 
                className="w-full bg-[#d6af00] hover:bg-[#b59300] text-white font-bold py-3 rounded-xl transition-colors shadow-md flex justify-center items-center"
            >
              Aanmelden {!isConfigured && '(Demo)'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Admin Header */}
      <div className="bg-[#555555] text-white py-6 px-4 shadow-lg border-b-4 border-[#d6af00]">
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center text-slate-300 text-sm">
                    <User size={14} className="mr-2" /> Ingelogd: <span className="text-white font-bold ml-1">{activeUser}</span>
                </div>
                <button onClick={handleLogout} className="text-xs font-bold uppercase tracking-wider text-[#d6af00] hover:text-white transition-colors">
                    Uitloggen
                </button>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h1 className="text-3xl font-display font-bold mb-2">Beheer Dashboard</h1>
                    <div className="flex space-x-2 mt-4">
                        <button 
                            onClick={() => setActiveTab('WORKSHOPS')}
                            className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${activeTab === 'WORKSHOPS' ? 'bg-[#d6af00] text-white' : 'bg-slate-600 text-slate-300 hover:bg-slate-500'}`}
                        >
                            Workshops
                        </button>
                        <button 
                            onClick={() => setActiveTab('USERS')}
                            className={`px-4 py-2 rounded-lg font-bold text-sm transition-colors ${activeTab === 'USERS' ? 'bg-[#d6af00] text-white' : 'bg-slate-600 text-slate-300 hover:bg-slate-500'}`}
                        >
                            Gebruikers / Team
                        </button>
                    </div>
                </div>
                
                {activeTab === 'WORKSHOPS' && (
                    <div className="flex gap-4">
                        <button 
                        onClick={() => {
                            if(isAdding && editingId) { resetForm(); setIsAdding(true); } 
                            else if (isAdding) { resetForm(); } 
                            else { setIsAdding(true); } 
                        }} 
                        className="bg-[#d6af00] hover:bg-[#b59300] text-white px-6 py-2 rounded-xl font-bold font-display shadow-md flex items-center transition-all"
                        >
                        {isAdding ? <X size={20} className="mr-2"/> : <Plus size={20} className="mr-2"/>}
                        {isAdding ? 'Annuleren' : 'Nieuwe Workshop'}
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>

      {/* CONTENT: USERS TAB */}
      {activeTab === 'USERS' && (
          <div className="max-w-4xl mx-auto px-4 mt-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                  <div className="flex items-center mb-6 text-[#555555]">
                      <Users className="w-6 h-6 mr-3 text-[#d6af00]" />
                      <h2 className="text-xl font-bold">Toegangsbeheer</h2>
                  </div>

                  {!isConfigured && (
                      <div className="mb-6 bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-sm font-bold">
                          Let op: Je zit in DEMO modus. Deze gebruikers zijn niet echt opgeslagen. Configureer Firebase om dit werkend te krijgen.
                      </div>
                  )}
                  
                  <div className="mb-8 p-4 bg-yellow-50 rounded-xl border border-yellow-100 text-sm text-slate-700">
                      <strong>Hoe werkt dit?</strong><br/>
                      1. Voeg hier het e-mailadres van een collega toe.<br/>
                      2. De collega moet een account aanmaken (registreren) via Firebase met ditzelfde e-mailadres.<br/>
                      3. Als het e-mailadres in deze lijst staat, krijgt hij/zij toegang tot dit dashboard.
                  </div>

                  <form onSubmit={handleAddUser} className="flex gap-4 mb-8">
                      <input 
                        type="email" 
                        required
                        value={newUserEmail}
                        onChange={(e) => setNewUserEmail(e.target.value)}
                        placeholder="collega@richtpunt.be" 
                        className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#d6af00] text-[#555555] font-medium placeholder:text-slate-400"
                      />
                      <button type="submit" className="bg-[#555555] hover:bg-slate-700 text-white px-6 py-3 rounded-xl font-bold">
                          Toevoegen
                      </button>
                  </form>

                  <div className="space-y-2">
                      <h3 className="text-sm font-bold text-slate-400 uppercase mb-3">Huidige Beheerders ({allowedUsers.length})</h3>
                      {allowedUsers.map(user => (
                          <div key={user.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                              <span className="font-medium text-slate-700">{user.email}</span>
                              <button onClick={() => handleRemoveUser(user.id)} className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-lg">
                                  <Trash2 size={18} />
                              </button>
                          </div>
                      ))}
                      {allowedUsers.length === 0 && <p className="text-slate-400 italic">Geen gebruikers gevonden.</p>}
                  </div>
              </div>
          </div>
      )}

      {/* CONTENT: WORKSHOPS TAB */}
      {activeTab === 'WORKSHOPS' && (
        <div className="max-w-7xl mx-auto px-4 mt-8 grid lg:grid-cols-3 gap-8">
            
            {/* ADD / EDIT FORM */}
            {isAdding && (
            <div className="lg:col-span-2 order-first lg:order-none">
                <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#d6af00] sticky top-8 animate-fade-in-up">
                    <h2 className="text-xl font-bold text-[#555555] mb-6 flex items-center pb-4 border-b border-slate-100">
                    {editingId ? <Pencil size={24} className="mr-2 text-[#d6af00]" /> : <Plus size={24} className="mr-2 text-[#d6af00]" />}
                    {editingId ? 'Workshop Bewerken' : 'Nieuwe Workshop'}
                    </h2>
                    
                    <form onSubmit={handleSaveWorkshop} className="space-y-6">
                    
                    {/* Basic Info */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Titel van de workshop</label>
                            <input required value={newWorkshop.title} onChange={e => setNewWorkshop({...newWorkshop, title: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#d6af00] focus:border-transparent outline-none transition-all text-[#555555] font-medium placeholder:text-slate-400" placeholder="bv. Robotica Fun" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Tijdsduur</label>
                            <input value={newWorkshop.duration} onChange={e => setNewWorkshop({...newWorkshop, duration: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#d6af00] text-[#555555] font-medium placeholder:text-slate-400" placeholder="bv. 2.5 uur" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Korte Omschrijving</label>
                        <textarea required value={newWorkshop.description} onChange={e => setNewWorkshop({...newWorkshop, description: e.target.value})} rows={3} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#d6af00] outline-none transition-all text-[#555555] font-medium placeholder:text-slate-400" placeholder="Wat is de essentie van deze workshop?" />
                    </div>

                    {/* Program & Objectives */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Programma (Verloop)</label>
                            <textarea 
                            value={newWorkshop.program} 
                            onChange={e => setNewWorkshop({...newWorkshop, program: e.target.value})} 
                            rows={6} 
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#d6af00] outline-none text-[#555555] font-medium placeholder:text-slate-400" 
                            placeholder="Beschrijf stap voor stap wat er gaat gebeuren..." 
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Doelstellingen</label>
                            <p className="text-xs text-slate-400 mb-2">Plaats elke doelstelling op een nieuwe regel.</p>
                            <textarea 
                            value={objectivesInput} 
                            onChange={e => setObjectivesInput(e.target.value)} 
                            rows={6} 
                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#d6af00] outline-none text-[#555555] font-medium placeholder:text-slate-400" 
                            placeholder="- Samenwerken&#10;- Programmeren&#10;- ..." 
                            />
                        </div>
                    </div>

                    {/* Target Groups */}
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Doelgroepen (Selecteer meerdere)</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {Object.values(TargetGroup).map(group => (
                            <label key={group} className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer border transition-all ${
                                (newWorkshop.targetGroups || []).includes(group) 
                                ? 'bg-yellow-50 border-[#d6af00] text-[#d6af00]' 
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}>
                                <input 
                                type="checkbox" 
                                checked={(newWorkshop.targetGroups || []).includes(group)}
                                onChange={() => toggleTargetGroup(group)}
                                className="w-5 h-5 accent-[#d6af00] rounded focus:ring-[#d6af00]"
                                />
                                <span className="text-sm font-bold">{group}</span>
                            </label>
                            ))}
                        </div>
                    </div>
                    
                    {/* Image & Tags */}
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Afbeelding URL</label>
                            <div className="flex gap-2">
                                <input value={newWorkshop.image} onChange={e => setNewWorkshop({...newWorkshop, image: e.target.value})} className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-[#555555] font-medium placeholder:text-slate-400" placeholder="https://..." />
                            </div>
                            {newWorkshop.image && (
                                <img src={newWorkshop.image} alt="Preview" className="mt-2 h-32 w-full object-cover rounded-lg border border-slate-200" />
                            )}
                        </div>
                        
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Labels / Tags</label>
                            <div className="flex gap-2 mb-3">
                                <input 
                                value={tagInput}
                                onChange={e => setTagInput(e.target.value)}
                                onKeyDown={e => {if(e.key === 'Enter'){ e.preventDefault(); addTag(); }}}
                                className="flex-1 p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none text-[#555555] font-medium placeholder:text-slate-400" 
                                placeholder="Typ en druk op Enter..." 
                                />
                                <button type="button" onClick={addTag} className="bg-slate-200 px-4 rounded-xl hover:bg-slate-300 font-bold text-slate-600">+</button>
                            </div>
                            <div className="flex gap-2 flex-wrap">
                                {(newWorkshop.tags || []).map(tag => (
                                <span key={tag} className="text-xs bg-yellow-100 text-[#d6af00] px-3 py-1.5 rounded-full font-bold flex items-center">
                                    {tag}
                                    <button type="button" onClick={() => removeTag(tag)} className="ml-2 hover:text-red-500"><X size={12}/></button>
                                </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex justify-end gap-4">
                        <button type="button" onClick={resetForm} className="px-6 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-colors">
                            Annuleren
                        </button>
                        <button type="submit" disabled={isSaving} className="bg-[#d6af00] text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-[#b59300] hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center">
                            {isSaving && <Loader2 className="animate-spin mr-2" />}
                            {editingId ? 'Wijzigingen Opslaan' : 'Workshop Toevoegen'}
                        </button>
                    </div>
                    </form>
                </div>
            </div>
            )}

            {/* LIST VIEW */}
            <div className={isAdding ? 'lg:col-span-1' : 'lg:col-span-3'}>
            <div className="grid gap-4">
                {workshops.map((w) => (
                    <div key={w.id} className={`bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex ${isAdding ? 'flex-col' : 'flex-col md:flex-row'} gap-4 items-center transition-all`}>
                        <img src={w.image} alt={w.title} className={`${isAdding ? 'w-full h-32' : 'w-24 h-24'} rounded-lg object-cover bg-slate-100`} />
                        
                        <div className="flex-1 text-center md:text-left w-full">
                        <h3 className="font-bold text-lg text-[#555555] leading-tight mb-1">{w.title}</h3>
                        {!isAdding && <p className="text-sm text-slate-500 mb-2 line-clamp-1">{w.description}</p>}
                        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                            <span className="text-xs font-bold bg-pink-50 text-kiempunt-pink px-2 py-1 rounded">{w.duration}</span>
                            {w.targetGroups.slice(0, 2).map(tg => (
                                <span key={tg} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded truncate max-w-[100px]">{tg}</span>
                            ))}
                            {w.targetGroups.length > 2 && <span className="text-xs text-slate-400">+{w.targetGroups.length - 2}</span>}
                        </div>
                        </div>

                        <div className={`flex ${isAdding ? 'w-full justify-between mt-2' : 'flex-row gap-2 self-end md:self-center'}`}>
                            <button 
                            onClick={() => handleEdit(w)}
                            className="text-kiempunt-pink hover:text-pink-600 hover:bg-pink-50 p-2 rounded-full transition-colors"
                            title="Bewerken"
                            >
                            <Pencil size={20} />
                            </button>
                            <button 
                            onClick={() => handleDelete(w.id)}
                            className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-full transition-colors"
                            title="Verwijderen"
                            >
                            <Trash2 size={20} />
                            </button>
                        </div>
                    </div>
                ))}

                {workshops.length === 0 && (
                    <div className="text-center py-12 bg-white rounded-xl border-2 border-dashed border-slate-200">
                    <p className="text-slate-400">
                        {isAdding ? 'Sla de workshop op om hem toe te voegen.' : 'Geen workshops gevonden.'}
                    </p>
                    </div>
                )}
            </div>
            </div>
        </div>
      )}
    </div>
  );
};