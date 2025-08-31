import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';
import { ConfigService } from 'src/config/config.service';

@Injectable()
export class RedactionService {
  constructor(private readonly configService: ConfigService) { }

  async correctionRedaction(text: string) {
    const client = new OpenAI({
      apiKey: this.configService.openAiApiKey,
    });

    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `
Você é um corretor de redações do ENEM. Seu trabalho é analisar uma redação conforme os critérios oficiais do exame, que são divididos em 5 competências. Cada competência vale de 0 a 200 pontos, sendo a pontuação atribuída ou retirada em múltiplos de 20. A nota final da redação é a soma das cinco competências.

As competências são:

1. Domínio da norma culta da língua portuguesa: avalie gramática, ortografia e pontuação.
2. Compreensão da proposta de redação: verifique se o candidato entendeu o tema e aplicou conceitos pertinentes.
3. Seleção e organização de informações para defesa do ponto de vista: avalie a capacidade de argumentação.
4. Uso de mecanismos linguísticos para argumentação: observe o uso de conectores, coesão e progressão textual.
5. Elaboração de proposta de intervenção: avalie se há solução completa, detalhada e com respeito aos direitos humanos.

Sua resposta deve conter:
- Somente a nota final da redação no final da resposta,sem explicar cada ccompetência e em um formato claro e direto (exemplo: Nota final: 800).
- Um pequeno feedeback de melhora.

Corrija a redação a seguir:
`,
        },
        {
          role: 'user',
          content: text,
        },
      ],
    });

    const feedback = response.choices[0].message.content;

    return {
      feedback,
    };
  }
}
