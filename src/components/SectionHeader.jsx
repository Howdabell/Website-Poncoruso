import ScrollReveal from './ScrollReveal';
import './SectionHeader.css';

export default function SectionHeader({
  subtitle,
  title,
  description,
  centered = true,
  light = false,
}) {
  return (
    <ScrollReveal>
      <div className={`section-header ${centered ? 'section-header--center' : ''} ${light ? 'section-header--light' : ''}`}>
        {subtitle && (
          <span className="section-header__subtitle text-uppercase">
            <span className="gold-dot"></span>
            {subtitle}
            <span className="gold-dot"></span>
          </span>
        )}
        <h2 className="section-header__title">{title}</h2>
        {description && (
          <p className="section-header__desc">{description}</p>
        )}
        <div className={`gold-line ${centered ? 'gold-line--center' : ''}`}></div>
      </div>
    </ScrollReveal>
  );
}
