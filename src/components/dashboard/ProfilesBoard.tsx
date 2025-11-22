'use client';
import { useState, useEffect } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, query, doc, updateDoc, addDoc } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import ProfileCard, { UserProfile } from './ProfileCard';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import ProfileForm from './ProfileForm';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';

const initialProfiles: Omit<UserProfile, 'id'>[] = [
  { name: 'Cabral', role: 'Gestor de Tráfego & Estrategista', photoUrl: 'https://i.pravatar.cc/150?u=cabral' },
  { name: 'Biel', role: 'Copywriter & Social Media', photoUrl: 'https://i.pravatar.cc/150?u=biel' },
  { name: 'Soares', role: 'Editor de Vídeo & Designer', photoUrl: 'https://i.pravatar.cc/150?u=soares' }
];

const ProfilesBoard = () => {
  const firestore = useFirestore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<UserProfile | null>(null);

  const profilesQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'perfis')) : null),
    [firestore]
  );
  const { data: profiles, isLoading } = useCollection<UserProfile>(profilesQuery);

  useEffect(() => {
    if (firestore && !isLoading && profiles?.length === 0) {
      const perfisRef = collection(firestore, 'perfis');
      initialProfiles.forEach(profile => {
        addDocumentNonBlocking(perfisRef, profile);
      });
    }
  }, [firestore, isLoading, profiles]);
  
  const handleEdit = (profile: UserProfile) => {
    setEditingProfile(profile);
    setIsDialogOpen(true);
  };

  const handleDialogChange = (open: boolean) => {
    if (!open) {
      setEditingProfile(null);
    }
    setIsDialogOpen(open);
  }

  const handleSaveProfile = (profileData: Omit<UserProfile, 'id'>) => {
    if (!firestore || !editingProfile) return;
    
    const profileRef = doc(firestore, 'perfis', editingProfile.id);
    updateDoc(profileRef, profileData);
    
    setIsDialogOpen(false);
    setEditingProfile(null);
  };

  if (isLoading) {
    return <div>Carregando perfis...</div>;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Perfis dos Sócios</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {profiles && profiles.map((profile) => (
          <ProfileCard 
            key={profile.id} 
            profile={profile}
            onEdit={() => handleEdit(profile)}
          />
        ))}
      </div>
      
       <Dialog open={isDialogOpen} onOpenChange={handleDialogChange}>
          <DialogContent className="sm:max-w-lg p-0 flex flex-col">
            <DialogHeader className="p-6 pb-0">
              <DialogTitle>Editar Perfil</DialogTitle>
              <DialogDescription>
                Altere as informações do perfil. As alterações serão visíveis para todos.
              </DialogDescription>
            </DialogHeader>
            <ProfileForm 
              onSave={handleSaveProfile} 
              onClose={() => handleDialogChange(false)}
              existingProfile={editingProfile} 
            />
          </DialogContent>
        </Dialog>
    </div>
  );
};

export default ProfilesBoard;
