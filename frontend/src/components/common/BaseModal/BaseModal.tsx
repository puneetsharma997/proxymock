import { Modal, type ModalProps } from "antd";
import type { ReactNode } from "react";

interface BaseModalProps extends Omit<ModalProps, "open" | "onCancel"> {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  destroyOnHidden?: boolean;
}

// Reusable ant design base modal
export const BaseModal = ({
  isOpen,
  onClose,
  title,
  children,
  destroyOnHidden = true,
  footer = null,
  width = 600,
  centered = true,
  keyboard = false,
  closable = false,
  maskClosable = false,
  className = "",
  ...restProps
}: BaseModalProps) => {
  return (
    <Modal
      title={title}
      open={isOpen}
      onCancel={onClose}
      footer={footer}
      width={width}
      centered={centered}
      keyboard={keyboard}
      closable={closable}
      mask={{ closable: maskClosable }}
      destroyOnHidden={destroyOnHidden}
      className={className}
      {...restProps}
    >
      {children}
    </Modal>
  );
};