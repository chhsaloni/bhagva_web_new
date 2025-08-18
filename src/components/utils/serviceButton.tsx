

import { useNavigate } from "react-router-dom";

type ServiceButtonProps = {
  button: React.ReactNode;
  path: string;
};

export const ServiceButton = ({ button, path }: ServiceButtonProps) => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(path)}
      className="bg-primary h-8 text-white px-4 rounded-full shadow-md absolute bottom-3 right-3 sm:static sm:translate-y-6 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 transition-all duration-500 ease-out"
    >
      {button}
    </button>
  );
};
