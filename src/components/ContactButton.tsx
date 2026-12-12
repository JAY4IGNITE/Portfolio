import GradientPillButton from './GradientPillButton';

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
    <GradientPillButton
      type="button"
      onClick={handleClick}
      className={`px-8 py-3.5 text-[11px] ${className}`}
    >
      Contact Me
    </GradientPillButton>
  );
};

export default ContactButton;
