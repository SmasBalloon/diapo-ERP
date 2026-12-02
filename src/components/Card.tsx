import type { CSSProperties, ReactNode } from 'react';
import { Fragment } from '@revealjs/react';

/** Couleurs de bordure / titre des cartes de statut (diapo bilan). */
const TONES = {
  done: { border: '#2e7d32', title: '#1b5e20' },
  doing: { border: '#d47200', title: '#8a4500' },
  todo: { border: '#b51621', title: '#96111a' },
} as const;

type Props = {
  /** Titre de la carte (h3). */
  title?: ReactNode;
  children?: ReactNode;
  /** true : la carte apparaît au clic (fragment fade-up). */
  reveal?: boolean;
  /** 'brand' : carte mise en avant · done / doing / todo : cartes de statut. */
  tone?: 'brand' | keyof typeof TONES;
  style?: CSSProperties;
  titleStyle?: CSSProperties;
};

/** Carte blanche arrondie. Avec `reveal`, elle s'affiche au clic. */
export function Card({ title, children, reveal = false, tone, style, titleStyle }: Props) {
  const toneStyle = tone && tone !== 'brand' ? TONES[tone] : undefined;
  const className = tone === 'brand' ? 'card brand' : 'card';
  const finalStyle = toneStyle ? { borderColor: toneStyle.border, ...style } : style;
  const content = (
    <>
      {title !== undefined && <h3 style={toneStyle ? { color: toneStyle.title, ...titleStyle } : titleStyle}>{title}</h3>}
      {typeof children === 'string' ? <p>{children}</p> : children}
    </>
  );
  return reveal ? (
    <Fragment as="div" className={className} animation="fade-up" style={finalStyle}>{content}</Fragment>
  ) : (
    <div className={className} style={finalStyle}>{content}</div>
  );
}
