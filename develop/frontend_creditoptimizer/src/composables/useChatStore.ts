import { ref } from 'vue';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface StoredChat {
  id: number;
  title: string;
  type_chat: string;
  createdAt: string;
  messages: ChatMessage[];
}

const HF_API_URL = 'https://router.huggingface.co/v1/chat/completions';
const DEFAULT_HF_MODEL = 'Qwen/Qwen2.5-7B-Instruct';

const FALLBACK_REPLIES = [
  'Based on your credit profile, keeping utilization below 30% on your primary card can boost your score within 1–2 billing cycles.',
  'Comparing APRs and annual fees, consolidating high-interest balances into a 0% intro APR card could save you significant interest.',
  'Setting up automatic minimum payments ensures you never miss a due date—payment history accounts for 35% of your credit score.',
];

async function fetchHuggingFaceReply(
  messages: ChatMessage[],
  chatType: string
): Promise<string> {
  const token = import.meta.env.VITE_HF_TOKEN as string | undefined;
  const model = (import.meta.env.VITE_HF_MODEL as string | undefined) || DEFAULT_HF_MODEL;

  if (!token || token === 'hf_your_token_here') {
    const fallback =
      FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)] ??
      'Here is a credit optimization tip.';
    return `${fallback} (Tip: set VITE_HF_TOKEN in .env to enable live Hugging Face LLM replies.)`;
  }

  const formattedMessages = [
    {
      role: 'system',
      content: `You are CreditOptimizer, a concise, helpful financial and credit-card optimization assistant. Current topic: ${chatType}. Give clear, practical advice.`,
    },
    ...messages.slice(-10).map((m) => ({
      role: m.sender === 'user' ? 'user' : 'assistant',
      content: m.text,
    })),
  ];

  const response = await fetch(HF_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages: formattedMessages,
      max_tokens: 350,
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    throw new Error(`Hugging Face API error (${response.status})`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new Error('Empty response from Hugging Face model');
  }
  return content;
}

export function useChatStore(userId: number) {
  const storageKey = `creditoptimizer_chats_${userId}`;

  const loadChats = (): StoredChat[] => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) as StoredChat[]) : [];
    } catch {
      return [];
    }
  };

  const chats = ref<StoredChat[]>(loadChats());
  const isReplying = ref(false);

  const persist = () => {
    localStorage.setItem(storageKey, JSON.stringify(chats.value));
  };

  const createChat = (title: string, type_chat = 'Credit Advice'): StoredChat => {
    const nextId =
      chats.value.length > 0 ? Math.max(...chats.value.map((c) => c.id)) + 1 : 1;

    const newChat: StoredChat = {
      id: nextId,
      title: title.trim() || `Chat #${nextId}`,
      type_chat,
      createdAt: new Date().toISOString(),
      messages: [
        {
          id: `msg-${Date.now()}-welcome`,
          sender: 'assistant',
          text: `Welcome to "${title.trim() || `Chat #${nextId}`}"! Ask me anything about credit cards, APRs, utilization, or debt optimization.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    };

    chats.value = [newChat, ...chats.value];
    persist();
    return newChat;
  };

  const deleteChat = (chatId: number) => {
    chats.value = chats.value.filter((c) => c.id !== chatId);
    persist();
  };

  const getChatById = (chatId: number): StoredChat | undefined => {
    return chats.value.find((c) => c.id === chatId);
  };

  const sendMessage = async (chatId: number, text: string) => {
    const chat = chats.value.find((c) => c.id === chatId);
    if (!chat || !text.trim() || isReplying.value) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    chat.messages.push({
      id: `msg-${Date.now()}-u`,
      sender: 'user',
      text: text.trim(),
      timestamp: now,
    });
    persist();

    isReplying.value = true;
    try {
      const reply = await fetchHuggingFaceReply(chat.messages, chat.type_chat);
      chat.messages.push({
        id: `msg-${Date.now()}-a`,
        sender: 'assistant',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } catch (err: any) {
      const fallback =
        FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)] ??
        'Unable to reach the LLM right now.';
      chat.messages.push({
        id: `msg-${Date.now()}-a`,
        sender: 'assistant',
        text: `${fallback} (${err?.message || 'LLM request failed'})`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } finally {
      isReplying.value = false;
      persist();
    }
  };

  return {
    chats,
    isReplying,
    createChat,
    deleteChat,
    getChatById,
    sendMessage,
  };
}
