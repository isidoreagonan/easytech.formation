
import { GoogleGenAI } from "@google/genai";
import { AI_KNOWLEDGE_BASE } from '../constants';
import { Course, Package } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const createEnhancedAIContext = () => {
  let context = `
🏢 PLATEFORME: ${AI_KNOWLEDGE_BASE.platform.name}
👨‍💻 CRÉATEUR: ${AI_KNOWLEDGE_BASE.platform.creator}
🎯 MISSION: ${AI_KNOWLEDGE_BASE.platform.mission}
📞 CONTACT: WhatsApp ${AI_KNOWLEDGE_BASE.platform.contact.whatsapp}, Email: ${AI_KNOWLEDGE_BASE.platform.contact.email}
⏰ SUPPORT: ${AI_KNOWLEDGE_BASE.platform.contact.support_hours}, Réponse: ${AI_KNOWLEDGE_BASE.platform.contact.response_time}

🎓 FORMATIONS DISPONIBLES:
`;

  Object.values(AI_KNOWLEDGE_BASE.courses).forEach(course => {
    if (course.category !== 'packages') {
      const c = course as Course;
      context += `
📚 ${c.name}:
   • Description: ${c.description}
   • Prix: ${c.price} ${c.currency}
   • Durée: ${c.duration}
   • Niveau: ${c.level}
   • Modules: ${c.modules}
   • Outils inclus: ${c.tools_included}
   • Bonus: ${c.bonus}
`;
    }
  });

  context += `
💎 PACKS PREMIUM:
`;

  Object.values(AI_KNOWLEDGE_BASE.courses).forEach(course => {
    if (course.category === 'packages') {
      const p = course as Package;
      context += `
🎁 ${p.name}:
   • Description: ${p.description}
   • Prix: ${p.price} ${p.currency} (au lieu de ${p.original_price} FCFA)
   • Économies: ${p.savings} FCFA
   • Durée: ${p.duration}
   • Inclus: ${p.includes.join(', ')}
   ${p.popular ? '   • ⭐ PLUS POPULAIRE' : ''}
`;
    }
  });

  context += `
✨ FONCTIONNALITÉS ULTRA-AVANCÉES:
${AI_KNOWLEDGE_BASE.features.join('\n')}

📋 POLITIQUES IMPORTANTES:
• Remboursement: ${AI_KNOWLEDGE_BASE.policies.refund}
• Paiement: ${AI_KNOWLEDGE_BASE.policies.payment}
• Support: ${AI_KNOWLEDGE_BASE.policies.support}
• Confidentialité: ${AI_KNOWLEDGE_BASE.policies.privacy}

💬 TÉMOIGNAGES ÉTUDIANTS:
${AI_KNOWLEDGE_BASE.testimonials.map(t => `• ${t.name} (${t.country}) - ${t.course}: "${t.text}" - Résultat: ${t.revenue}`).join('\n')}
`;

  return context;
};

export const askAI = async (question: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return Promise.resolve("🤖 Désolé, la clé API pour l'assistant IA n'est pas configurée. Veuillez contacter le support.");
  }
  
  const context = createEnhancedAIContext();
  const prompt = `Tu es l'Assistant IA Ultra-Avancé d'EASYTECH 3.0, une plateforme révolutionnaire de formation digitale créée par Isidore AGONAN. Tu es un expert en technologie, IA, et formation digitale.

CONTEXTE EASYTECH 3.0:
${context}

INSTRUCTIONS AVANCÉES:
- Réponds en français de manière professionnelle, précise et engageante.
- Utilise des emojis appropriés pour rendre les réponses plus vivantes.
- Structure tes réponses avec des sections claires si nécessaire (titres en gras, listes à puces).
- Si la question concerne nos formations/prix/services, utilise EXACTEMENT les informations du contexte.
- Pour les questions techniques, propose des solutions concrètes.
- Si tu ne peux pas répondre précisément, dirige vers notre support premium (WhatsApp ou email).
- Montre l'expertise et l'innovation d'EASYTECH 3.0.

QUESTION DE L'UTILISATEUR: ${question}

Réponds de manière experte et utile :`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "🤖 Désolé, une erreur est survenue lors de la communication avec le service d'intelligence artificielle. Veuillez réessayer plus tard ou contacter le support via WhatsApp.";
  }
};
