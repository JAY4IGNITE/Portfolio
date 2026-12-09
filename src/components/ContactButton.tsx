interface ContactButtonProps {
  className?: string;
}

const ContactButton = ({ className = '' }: ContactButtonProps) => {
  const handleClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = 'mailto:jayasaikrishnavasamsetti@gmail.com';
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`
        relative inline-flex items-center justify-center rounded-full font-medium uppercase tracking-widest text-white
        px-8 py-3.5 text-[11px] cursor-pointer
        transition-opacity duration-200 hover:opacity-90
        ${className}
      `}
      style={{
        background:
          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          '0px 4px 12px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
        outline: '2px solid white',
        outlineOffset: '-3px',
      }}
    >
      Contact Me
    </button>
  );
};

export default ContactButton;
