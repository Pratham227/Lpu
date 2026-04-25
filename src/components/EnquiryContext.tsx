import { createContext, ReactNode, useContext, useState } from "react";

type EnquiryContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | undefined>(undefined);

export const EnquiryProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <EnquiryContext.Provider value={{ isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false) }}>
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = () => {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used within EnquiryProvider");
  return ctx;
};
