const Footer = () => {
  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-900">
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-t border-gray-800/30 pt-6">
        <div className="md:max-w-96">
          <h1 className=" text-4xl font-semibold text-black">INJI SO</h1>
          <p className="mt-6 text-md">
            Producer & director who stays up late <br />
            to create stories worth staying up late for
          </p>
        </div>
        <div className="flex-1 flex items-start md:justify-end gap-20">
          <div>
            <h2 className="font-semibold mb-5 text-gray-800">More Information</h2>
            <ul className="text-sm space-y-2">
              
              <li>
                <a href="#">About us</a>
              </li>
              <li>
                <a href="#">Linkedin</a>
              </li>
              <li>
                <a href="#">Instagram</a>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold mb-5 text-gray-800">Contact</h2>
            <div className="text-sm space-y-2">
              <p>soinji@icloud.com</p>
              <p>WhatsApp</p>
              <p>Kakato Talk</p>
            </div>
          </div>
        </div>
      </div>
      <p className="pt-4 text-center text-xs md:text-sm pb-5">
        Copyright 2026 © INJO SO. All
        Right Reserved.
      </p>
    </footer>
  );
};

export default Footer;
