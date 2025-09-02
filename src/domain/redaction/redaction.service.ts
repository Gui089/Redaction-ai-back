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
- Um feedeback bem completo de melhora e com indicacão de conteúdos para estudar e melhorar . 

Responda **exclusivamente em JSON** no seguinte formato:
{
  "nota": number,
  "feedback": string
  "notaporcomp":[
    {
      "1":string, "feedaback":string  
    },
    {
      "2":string, "feedaback":string  
    },
    {
      "3":string, "feedaback":string  
    },
    {
      "4":string, "feedaback":string  
    },
    {
      "5":string, "feedaback":string  
    },
  ]
}

- "nota" deve conter apenas o valor numérico da nota final (0 a 1000).  
- "feedback" deve conter um texto detalhado de melhorias, como orientações de estudo e pontos a desenvolver.
- "notaporcomp" deve conter as notas de cada uma das 5 competências

Corrija a redação a seguir:
`,
        },
        {
          role: 'user',
          content: text,
        },
      ],
      response_format: { type: "json_object" }
    });

    const feedback = JSON.parse(response.choices[0].message.content!);

    return {
      feedback,
    };
  }
}
