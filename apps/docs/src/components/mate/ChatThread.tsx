import React from 'react';
import styles from './kit.module.css';
import tokens from './tokens.module.css';
import WorkCard from './WorkCard';
import { Face, Icon, Mark } from './parts';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const { THREADS, MATES, WORDS } = require('./fixture.cjs');

type Item =
  | { you: string }
  | { mate: string; meta: string; text: string; parts?: { head: string; text: string }[] }
  | { card: { state: 'draft' | 'accept' | 'review' | 'merged'; number: number } };

/** The composer at the foot of a conversation. */
export function Composer() {
  return (
    <div aria-hidden="true" className={styles.composer}>
      <span className={styles.composerHint}>{WORDS.composer}</span>
      <span className={styles.composerRow}>
        <span className={styles.composerMode}>{WORDS.mode} ▾</span>
        <Icon name="clip" size={15} />
        <span className={styles.composerSend}>
          <Icon name="send" size={14} />
        </span>
      </span>
    </div>
  );
}

/** A conversation's messages and the work card among them. */
export function Messages({
  thread,
  card,
  marks = {},
}: {
  thread: string;
  card?: string;
  marks?: { conversation?: number; card?: number };
}) {
  const items: Item[] = THREADS[thread] ?? THREADS.first;
  return (
    <div className={styles.thread}>
      {items.map((item, index) => {
        if ('you' in item)
          return (
            <div className={styles.you} key={index}>
              <p className={styles.youBubble}>{item.you}</p>
            </div>
          );
        if ('mate' in item) {
          const mate = MATES[item.mate];
          return (
            <div className={styles.mateMsg} key={index}>
              {marks.conversation ? <Mark className={styles.markThread} n={marks.conversation} /> : null}
              <p className={styles.mateHead}>
                <Face shape={mate.shape} size={16} tint={mate.tint} />
                <b>{mate.name}</b>
                <span className={styles.mateMeta}>{item.meta}</span>
              </p>
              <p className={styles.mateText}>{item.text}</p>
              {(item.parts ?? []).map((part) => (
                <p className={styles.mateText} key={part.head}>
                  <b>{part.head}</b> {part.text}
                </p>
              ))}
            </div>
          );
        }
        return (
          <div className={styles.threadCard} key={index}>
            {marks.card ? <Mark className={styles.markCard} n={marks.card} /> : null}
            <WorkCard inline number={item.card.number} state={(card as typeof item.card.state) ?? item.card.state} />
          </div>
        );
      })}
    </div>
  );
}

/**
 * Pip's conversation: your message, Pip's answer and the work card it left,
 * over the composer. `card` sets the card's state. Its text twin is
 * convertChatThreadToMarkdown.
 */
export default function ChatThread({ thread = 'first', card }: { thread?: string; card?: string }) {
  return (
    <figure aria-label="Pip's conversation" className={`${tokens.kit} ${styles.stage} ${styles.chatStage}`}>
      <Messages card={card} thread={thread} />
      <Composer />
    </figure>
  );
}
