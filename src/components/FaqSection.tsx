import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/consultancyData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-8 border-t border-gray-200 bg-gray-50 py-20 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-medium text-gray-500">Frequently Asked Questions</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#202A36] [text-wrap:balance]">
            Clear answers before you begin.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            Transparent timelines, consultation structure, and embassy filing policies—with no
            hidden terms.
          </p>
        </div>

        <div className="divide-y divide-gray-200 border-y border-gray-200 lg:col-span-8">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#202A36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A36]"
                >
                  <span className="text-base font-medium text-gray-900">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gray-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#202A36]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div id={`panel-${item.id}`} className="pb-5 pr-8 text-sm leading-relaxed text-gray-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
