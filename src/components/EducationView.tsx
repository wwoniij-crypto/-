import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react';
import { EDUCATION_TOPICS } from '../data/educationData';
import { VisualDiagram } from './VisualDiagrams';
import { ReferenceStrip } from './ReferenceStrip';

interface EducationViewProps {
  onOpenReferences: () => void;
}

export const EducationView: React.FC<EducationViewProps> = ({ onOpenReferences }) => {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [cardIndex, setCardIndex] = useState(0);

  const activeTopic = EDUCATION_TOPICS.find((t) => t.id === selectedTopicId);

  const openTopic = (id: string) => {
    setSelectedTopicId(id);
    setCardIndex(0);
  };

  if (activeTopic) {
    const card = activeTopic.cards[cardIndex];
    const total = activeTopic.cards.length;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setSelectedTopicId(null)}
            className="h-11 px-3.5 rounded-xl border border-khaki-200 bg-white hover:bg-olive-50 text-olive-900 text-sm font-medium inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>교육 목록</span>
          </button>
          <span className="font-mono text-xs font-semibold text-khaki-700 tabular-nums">
            카드 {cardIndex + 1} / {total}
          </span>
        </div>

        <div className="space-y-1">
          <p className="font-mono text-xs font-bold text-olive-800 tabular-nums">
            건강교육 {activeTopic.number}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-olive-950">{activeTopic.title}</h1>
          <p className="text-sm text-khaki-700">{activeTopic.subtitle}</p>
        </div>

        {/* Diagram visual */}
        <VisualDiagram type={activeTopic.diagram} />

        {/* Interactive Card News Slide */}
        <article className="bg-white border border-khaki-200 rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-khaki-700">
              핵심 포인트 {cardIndex + 1}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-olive-950">{card.heading}</h2>
            <p className="text-base font-semibold text-olive-800 bg-olive-50 border border-khaki-200 rounded-2xl p-4 leading-relaxed">
              {card.keyMessage}
            </p>
          </div>

          <ul className="space-y-3 text-sm sm:text-base text-olive-900 leading-relaxed">
            {card.points.map((pt, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-white bg-olive-800 w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                  {i + 1}
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          {card.caution && (
            <p className="text-xs sm:text-sm text-amber-950 bg-amber-50 border border-amber-200 rounded-xl p-3.5 leading-relaxed">
              <strong>유의사항:</strong> {card.caution}
            </p>
          )}

          {/* Slide Navigation */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-khaki-100">
            <button
              type="button"
              disabled={cardIndex === 0}
              onClick={() => setCardIndex((prev) => Math.max(0, prev - 1))}
              className="h-11 px-4 rounded-xl border border-khaki-200 bg-white hover:bg-olive-50 disabled:opacity-40 disabled:cursor-not-allowed text-olive-900 text-sm font-semibold inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>이전 카드</span>
            </button>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              {activeTopic.cards.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 rounded-full transition-all ${
                    i === cardIndex ? 'w-6 bg-olive-800' : 'w-2 bg-khaki-200'
                  }`}
                />
              ))}
            </div>

            {cardIndex < total - 1 ? (
              <button
                type="button"
                onClick={() => setCardIndex((prev) => Math.min(total - 1, prev + 1))}
                className="h-11 px-4 rounded-xl bg-olive-800 hover:bg-olive-900 text-white text-sm font-semibold inline-flex items-center gap-1"
              >
                <span>다음 카드</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setSelectedTopicId(null)}
                className="h-11 px-4 rounded-xl bg-olive-800 hover:bg-olive-900 text-white text-sm font-semibold"
              >
                학습 완료
              </button>
            )}
          </div>
        </article>

        <ReferenceStrip sourceIds={activeTopic.sourceIds} onOpenAll={onOpenReferences} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-bold text-olive-950">건강교육 및 예방수칙</h1>
        <p className="text-sm text-khaki-700">
          복잡한 글 대신 카드뉴스와 핵심 도해로 군 장병 건강관리 원칙을 쉽게 학습합니다.
        </p>
      </div>

      {/* Topic Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {EDUCATION_TOPICS.map((topic) => (
          <button
            key={topic.id}
            type="button"
            onClick={() => openTopic(topic.id)}
            className="text-left bg-white border border-khaki-200 hover:border-olive-700 rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors min-h-[180px]"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-khaki-700">
                <span className="font-mono font-bold text-olive-800 tabular-nums">
                  {topic.number}.
                </span>
                <span className="tabular-nums">카드 {topic.cards.length}장</span>
              </div>
              <h2 className="text-lg font-bold text-olive-950">{topic.title}</h2>
              <p className="text-xs sm:text-sm text-khaki-700 leading-relaxed">
                {topic.subtitle}
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-khaki-100 text-xs font-semibold text-olive-900">
              <span>카드뉴스 보기</span>
              <ChevronRight className="w-4 h-4 text-khaki-600" aria-hidden="true" />
            </div>
          </button>
        ))}
      </div>

      {/* Quick visual reference block */}
      <VisualDiagram type="rice_principle" />
      <VisualDiagram type="report_flow" />
    </div>
  );
};
