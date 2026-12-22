import { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/consultancyData';
import { buildWhatsAppUrl } from '../utils/consultancyLogic';

const QUICK_TOPICS = [
  'Free Study Abroad Consultation',
  'University & Course Guidance',
  'Scholarship & Education Loan Assistance',
  'Visa Guidance & Documentation',
  'Pre-Departure & Post-Study Work',
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0]);
  const [studentName, setStudentName] = useState('');
  const [targetCountry, setTargetCountry] = useState('United Kingdom');

  const composedMessage = [
    `Hello Yasvi Overseas Consultancy,`,
    studentName.trim() ? `My name is ${studentName.trim()}.` : '',
    `I would like assistance with: ${selectedTopic}.`,
    `Target country: ${targetCountry}.`,
  ]
    .filter(Boolean)
    .join(' ');

  const whatsappHref = buildWhatsAppUrl(CONTACT_INFO.whatsappDigits, composedMessage);

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div
          id="whatsapp-chat-panel"
          role="dialog"
          aria-label="WhatsApp quick chat with Yasvi Overseas Consultancy"
          className="w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 bg-[#15803D] px-5 py-4 text-white">
            <div>
              <p className="text-sm font-semibold">Yasvi Overseas on WhatsApp</p>
              <p className="text-xs text-green-100 tabular-nums">
                {CONTACT_INFO.phoneDisplay} · Free Consultation
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp chat panel"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4 p-5">
            <div>
              <p className="text-xs font-medium text-gray-600">Select a topic</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => {
                  const active = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopic(topic)}
                      aria-pressed={active}
                      className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#202A36] text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="wa-student-name" className="block text-xs font-medium text-gray-700">
                  Your Name (Optional)
                </label>
                <input
                  id="wa-student-name"
                  type="text"
                  placeholder="Your name"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 placeholder:text-gray-400 focus:border-[#15803D] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="wa-target-country" className="block text-xs font-medium text-gray-700">
                  Target Country
                </label>
                <select
                  id="wa-target-country"
                  value={targetCountry}
                  onChange={(e) => setTargetCountry(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 focus:border-[#15803D] focus:outline-none"
                >
                  <option value="United Kingdom">UK</option>
                  <option value="United States">USA</option>
                  <option value="Canada">Canada</option>
                  <option value="Australia">Australia</option>
                  <option value="New Zealand">New Zealand</option>
                  <option value="Ireland">Ireland</option>
                  <option value="Germany">Germany</option>
                  <option value="Other / Undecided">Other / Undecided</option>
                </select>
              </div>
            </div>

            <a
              data-testid="whatsapp-launch-link"
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#166534]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Start WhatsApp Chat</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="whatsapp-chat-panel"
        aria-label={open ? 'Close WhatsApp chat widget' : 'Chat with Yasvi Overseas on WhatsApp'}
        className="inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#15803D] text-sm font-medium text-white shadow-lg transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] sm:w-auto sm:px-4"
      >
        {open ? (
          <X className="h-5 w-5 shrink-0" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        )}
        <span className="hidden whitespace-nowrap sm:inline">WhatsApp Us</span>
      </button>
    </div>
  );
}
