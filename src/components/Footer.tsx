const Footer = () => {
  return (
    <footer className="bg-footer-bg py-10">
      <div className="container-page">
        <div className="border-t border-white/10 pt-8 text-center text-xs text-footer-foreground">
          <p className="mx-auto max-w-4xl leading-relaxed">
            Disclaimer: We act as a marketing service partner only. LPU University hold full rights to request change or
            removal of any non-relevant content. Images used are for illustrative purposes and do not directly represent
            the respective colleges or universities.
          </p>
          <a href="#" className="mt-3 inline-block text-primary hover:underline">
            Privacy-Policy
          </a>
          <p className="mt-2 text-footer-foreground">© 2025 | All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
