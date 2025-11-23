'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Timestamp } from 'firebase/firestore';

interface TimeAgoProps {
  timestamp: Timestamp;
}

const TimeAgo = ({ timestamp }: TimeAgoProps) => {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    // This effect runs only on the client, after hydration
    setTimeAgo(formatDistanceToNow(timestamp.toDate(), { addSuffix: true, locale: ptBR }));
  }, [timestamp]);

  // Render a placeholder or nothing on the server and initial client render
  if (!timeAgo) {
    return null;
  }

  return <span className="text-sm">{timeAgo}</span>;
};

export default TimeAgo;
