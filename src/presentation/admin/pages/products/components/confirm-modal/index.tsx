import React from 'react';
import { ConfirmModalProps } from './confirm-modal.types';
import { ConfirmModalView } from './confirm-modal.view';

/**
 * Controller for the ConfirmModal component.
 */
export const ConfirmModal: React.FC<ConfirmModalProps> = (props) => {
  return <ConfirmModalView {...props} />;
};

export default ConfirmModal;
