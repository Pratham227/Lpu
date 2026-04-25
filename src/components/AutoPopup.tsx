import { useEffect } from "react";
import { useEnquiry } from "./EnquiryContext";

const AutoPopup = () => {
  const { open, isOpen } = useEnquiry();

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isOpen) {
        open();
      }
    }, 30000); // every 30 seconds

    return () => clearInterval(interval);
  }, [open, isOpen]);

  return null;
};

export default AutoPopup;