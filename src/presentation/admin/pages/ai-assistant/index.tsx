import React from 'react';
import { AdminLayout } from '@/presentation/admin/templates/index';
import { useAiAssistant } from './ai-assistant.hook';
import { AiAssistantView } from './ai-assistant.view';

/**
 * Page component for the AI Operations Assistant
 */
export const AdminAiAssistantPage: React.FC = () => {
  const hookProps = useAiAssistant();

  return (
    <AdminLayout>
      <AiAssistantView {...hookProps} />
    </AdminLayout>
  );
};
