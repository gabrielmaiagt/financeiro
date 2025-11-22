'use client';
import { useState } from 'react';
import { useFirestore, useCollection } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import { useMemoFirebase } from '@/firebase/provider';
import ProfileCard, { UserProfile } from './ProfileCard';

const ProfilesBoard = () => {
  const firestore = useFirestore();

  // In a real app, this would come from a 'users' or 'profiles' collection
  const profiles: UserProfile[] = [
    { id: '1', name: 'Cabral', role: 'Gestor de Tráfego & Estrategista', photoUrl: 'https://i.pravatar.cc/150?u=cabral' },
    { id: '2', name: 'Biel', role: 'Copywriter & Social Media', photoUrl: 'https://i.pravatar.cc/150?u=biel' },
    { id: '3', name: 'Soares', role: 'Editor de Vídeo & Designer', photoUrl: 'https://i.pravatar.cc/150?u=soares' }
  ];

  const { data: realProfiles, isLoading } = useCollection<UserProfile>(
    useMemoFirebase(() => (firestore ? query(collection(firestore, 'perfis')) : null), [firestore])
  );
  
  const displayProfiles = realProfiles && realProfiles.length > 0 ? realProfiles : profiles;


  const handleEdit = (profile: UserProfile) => {
    // TODO: Implement editing logic
    console.log('Editing profile:', profile.id);
    alert('A funcionalidade de edição de perfil será implementada em breve!');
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
        {displayProfiles.map((profile) => (
          <ProfileCard 
            key={profile.id} 
            profile={profile}
            onEdit={() => handleEdit(profile)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProfilesBoard;
