import AdmissionProcess from "@/components/AdmissionProcess";
import { EnquiryProvider } from "@/components/EnquiryContext";
import FloatingCTA from "@/components/FloatingCTA";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import PopupForm from "@/components/PopupForm";
import Programs from "@/components/Programs";
import Recognition from "@/components/Recognition";
import WhyChoose from "@/components/WhyChoose";

const Index = () => {
  return (
    <EnquiryProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Recognition />
          <WhyChoose />
          <Programs />
          <AdmissionProcess />
        </main>
        <Footer />
        <FloatingCTA />
        <PopupForm />
      </div>
    </EnquiryProvider>
  );
};

export default Index;
